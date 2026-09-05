"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { WhatsAppCta, WhatsAppHelper } from "@/components/site/whatsapp-cta";
import { track } from "@/lib/analytics";
import { submitBrief } from "./actions";
import {
  briefSchema,
  emptyBrief,
  stepFields,
  BUDGET_BANDS,
  FORMATS,
  CHANNELS,
  LANGUAGES,
  HEARD_OPTIONS,
  type BriefInput,
} from "@/lib/brief-schema";
import { process as studioProcess } from "@/lib/objections";

const STORAGE_KEY = "aim.brief.v1";

const STEPS = [
  { title: "What do you need?", hint: "Pick one or more. Nothing here is binding." },
  { title: "What's the story?", hint: "Most agency forms ask for deliverables. This one asks what you are trying to say." },
  { title: "Scope", hint: "Rough is fine. We will pin it down together." },
  { title: "Timeline & budget", hint: "“Not sure yet” is a real answer and never blocks anything." },
  { title: "You", hint: "Only a WhatsApp number is required — that is where we will reply." },
];

type Errors = Record<string, string[] | undefined>;

/** Hoisted so it is not a component created during render. */
function FieldError({ name, errors }: { name: string; errors: Errors }) {
  if (!errors[name]?.length) return null;
  return (
    <p id={`${name}-error`} role="alert" className="mt-2 text-[0.8125rem] text-[#9E3620]">
      {errors[name]![0]}
    </p>
  );
}

export function BriefForm({ offers }: { offers: { slug: string; name: string; shortDesc: string }[] }) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<BriefInput>({ ...emptyBrief, consent: false as never });
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [done, setDone] = useState<{ projectName: string } | null>(null);
  const [pending, startTransition] = useTransition();
  const [restored, setRestored] = useState(false);
  /* Guards the save effect: without it, the first save fires on mount with the
     empty initial state and wipes the draft before the restore can read it. */
  const [hydrated, setHydrated] = useState(false);
  const [uploadState, setUploadState] = useState<{ busy: boolean; error: string | null }>({
    busy: false,
    error: null,
  });
  const headingRef = useRef<HTMLHeadingElement>(null);

  /* §13 — progress saved in localStorage. A refresh must not lose the brief.
     Restored in a layout effect, synchronously, before the first paint: a
     deferred restore can land after the visitor has already started clicking
     and overwrite what they just typed, and it can also race the save effect
     into wiping the very draft it is meant to recover. Both of those are
     exactly the failure §13 is guarding against, so the rule is suppressed
     here rather than worked around. */
  useLayoutEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { values: BriefInput; step: number };
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setValues({ ...emptyBrief, ...parsed.values, consent: false as never });
        setStep(Math.min(parsed.step ?? 0, STEPS.length - 1));
        /* Only claim a restore if there is something worth restoring. */
        if (
          parsed.values?.brandDescription ||
          parsed.values?.projectName ||
          parsed.values?.offers?.length
        ) {
          setRestored(true);
        }
      }
    } catch {
      /* a corrupt draft is not worth an error message */
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated || done) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ values, step }));
    } catch {
      /* storage full or blocked — the form still works */
    }
  }, [values, step, done, hydrated]);

  const set = <K extends keyof BriefInput>(key: K, value: BriefInput[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key as string]: undefined }));
  };

  const toggle = (key: "offers" | "formats" | "languages" | "channels", value: string) => {
    const current = (values[key] as string[]) ?? [];
    set(key, current.includes(value) ? current.filter((x) => x !== value) : [...current, value]);
  };

  const validateStep = (index: number) => {
    const result = briefSchema.safeParse(values);
    if (result.success) return true;
    const flat = result.error.flatten().fieldErrors as Errors;
    const fields = stepFields[index] as readonly string[];
    const stepErrors: Errors = {};
    let bad = false;
    for (const f of fields) {
      if (flat[f]?.length) {
        stepErrors[f] = flat[f];
        bad = true;
      }
    }
    setErrors(stepErrors);
    return !bad;
  };

  const next = () => {
    if (!validateStep(step)) {
      headingRef.current?.focus();
      return;
    }
    track("brief_step", { step: step + 1 });
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    headingRef.current?.focus();
  };

  const back = () => {
    setStep((s) => Math.max(s - 1, 0));
    headingRef.current?.focus();
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!validateStep(4)) {
      headingRef.current?.focus();
      return;
    }
    startTransition(async () => {
      const res = await submitBrief(values);
      if (res.ok) {
        track("brief_submitted");
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {}
        setDone({ projectName: res.projectName });
      } else {
        track("brief_failed");
        setFormError(res.error);
        setErrors((res.fieldErrors as Errors) ?? {});
        headingRef.current?.focus();
      }
    });
  };

  const progress = useMemo(() => ((step + 1) / STEPS.length) * 100, [step]);

  /* §13 — direct-to-storage upload with a short-lived signed PUT. A failure
     here never blocks the brief; the file is optional and we say so. */
  const uploadFiles = async (list: FileList | null) => {
    if (!list?.length) return;
    setUploadState({ busy: true, error: null });
    const keys: string[] = [...(values.fileUrls ?? [])];
    try {
      for (const file of Array.from(list).slice(0, 5 - keys.length)) {
        const res = await fetch("/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contentType: file.type, size: file.size }),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error ?? "Upload failed");
        const put = await fetch(json.url, {
          method: "PUT",
          headers: { "Content-Type": file.type },
          body: file,
        });
        if (!put.ok) throw new Error("The file did not finish uploading");
        keys.push(json.key);
      }
      set("fileUrls", keys);
      setUploadState({ busy: false, error: null });
    } catch (err) {
      setUploadState({
        busy: false,
        error:
          err instanceof Error
            ? `${err.message}. You can send it on WhatsApp instead — the brief still goes through.`
            : "That did not upload. Send it on WhatsApp instead.",
      });
    }
  };

  /* ── Confirmation. noindex, and it gives them something. ─────────── */
  if (done) {
    return (
      <div className="shell max-w-[68rem] pt-[9.5rem] pb-[clamp(4rem,8vw,7rem)]">
        <p className="label-mono text-naadan-ink">Brief sent</p>
        <h1 className="mt-6 max-w-[18ch] font-display text-[clamp(2rem,5vw,3.75rem)] leading-[1.02] font-light tracking-[-0.032em]">
          We have it. You will hear from us on WhatsApp.
        </h1>
        <p className="mt-6 max-w-[54ch] text-[1.0625rem] leading-[1.62] text-ink-2">
          Nothing else is needed from you right now. If you would rather keep talking straight away,
          the button below opens a chat already carrying your project name.
        </p>

        <div className="mt-9 flex flex-wrap gap-2.5">
          <WhatsAppCta
            surface="start-confirmation"
            subject={done.projectName || undefined}
            label="Continue on WhatsApp"
            size="lg"
          />
          <Link href="/work">
            <Button variant="outline" size="lg" asChild={false}>
              Watch the reel
            </Button>
          </Link>
        </div>
        <WhatsAppHelper className="mt-4" />

        <div className="mt-16 border-t border-rule pt-10">
          <p className="label-mono text-ink-3">What happens next</p>
          <ol className="mt-6 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {studioProcess.map((p) => (
              <li key={p.step} className="bg-paper p-6">
                <span className="label-mono text-naadan-ink">{p.step}</span>
                <h2 className="mt-3 font-display text-[1.0625rem] font-medium">{p.title}</h2>
                <p className="mt-2 text-[0.875rem] leading-[1.55] text-ink-2">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    );
  }

  const field = "w-full border border-rule-2 bg-paper px-4 py-3.5 text-[0.9375rem] text-ink placeholder:text-ink-3 focus:border-ink focus-visible:outline-none";
  const labelCls = "block text-[0.9375rem] font-medium text-ink";

  const chip = (active: boolean) =>
    cn(
      "border px-4 py-3 text-left text-[0.9375rem] transition-colors duration-200",
      active
        ? "border-ink bg-ink text-paper"
        : "border-rule-2 text-ink-2 hover:border-ink hover:text-ink",
    );

  return (
    <div className="shell max-w-[68rem] pt-[9.5rem] pb-[clamp(4rem,8vw,7rem)]">
      <p className="label-mono text-ink-3">Send a brief</p>
      <h1 className="mt-6 max-w-[20ch] font-display text-[clamp(2rem,5vw,3.75rem)] leading-[1.02] font-light tracking-[-0.032em]">
        The first meeting, in writing.
      </h1>
      <p className="mt-6 max-w-[56ch] text-[1.0625rem] leading-[1.62] text-ink-2">
        Five short steps. Three answers are required and the rest can wait. Your progress is saved
        on this device as you go, so you can close the tab and come back.
      </p>

      {restored ? (
        <p className="label-mono mt-6 inline-block border border-rule-2 px-3 py-2 text-ink-2">
          Draft restored from this device
        </p>
      ) : null}

      <div className="mt-12 border-t border-rule pt-8">
        {/* Progress. A real meter, not decoration. */}
        <div className="flex items-center gap-4">
          <p className="label-mono text-ink-3 tabular-nums">
            Step {step + 1} of {STEPS.length}
          </p>
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            aria-label="Brief progress"
            className="h-px flex-1 bg-rule"
          >
            <div
              className="h-px bg-naadan transition-[width] duration-500 ease-[var(--ease-out-quart)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mt-8 font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-tight font-light tracking-[-0.025em] focus:outline-none"
        >
          {STEPS[step].title}
        </h2>
        <p className="mt-3 max-w-[56ch] text-[0.9375rem] text-ink-2">{STEPS[step].hint}</p>

        <form onSubmit={onSubmit} noValidate className="mt-10">
          {/* Honeypot. Hidden from people, offered to bots. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.website ?? ""}
              onChange={(e) => set("website", e.target.value)}
            />
          </div>

          {step === 0 ? (
            <fieldset>
              <legend className="sr-only">What do you need?</legend>
              <div className="grid gap-3 sm:grid-cols-3">
                {offers.map((o) => {
                  const active = (values.offers ?? []).includes(o.slug);
                  return (
                    <button
                      type="button"
                      key={o.slug}
                      aria-pressed={active}
                      onClick={() => toggle("offers", o.slug)}
                      className={cn(chip(active), "flex flex-col gap-2 p-5")}
                    >
                      <span className="font-display text-[1.0625rem] font-medium">{o.name}</span>
                      <span className={cn("text-[0.8125rem] leading-relaxed", active ? "text-paper/80" : "text-ink-3")}>
                        {o.shortDesc}
                      </span>
                    </button>
                  );
                })}
              </div>
              <FieldError errors={errors} name="offers" />
            </fieldset>
          ) : null}

          {step === 1 ? (
            <div className="grid gap-7">
              <div>
                <label htmlFor="projectName" className={labelCls}>
                  Project name <span className="text-ink-3">(optional)</span>
                </label>
                <input
                  id="projectName"
                  className={cn(field, "mt-2.5")}
                  value={values.projectName ?? ""}
                  onChange={(e) => set("projectName", e.target.value)}
                  placeholder="Monsoon launch film"
                />
              </div>
              <div>
                <label htmlFor="brandDescription" className={labelCls}>
                  Who is the brand, and what does it stand for?
                </label>
                <p className="mt-1.5 text-[0.8125rem] text-ink-3">
                  The real version, not the deck version. Two or three sentences is plenty.
                </p>
                <textarea
                  id="brandDescription"
                  required
                  rows={5}
                  aria-describedby={errors.brandDescription ? "brandDescription-error" : undefined}
                  aria-invalid={Boolean(errors.brandDescription)}
                  className={cn(field, "mt-2.5 resize-y")}
                  value={values.brandDescription ?? ""}
                  onChange={(e) => set("brandDescription", e.target.value)}
                />
                <FieldError errors={errors} name="brandDescription" />
              </div>
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label htmlFor="audience" className={labelCls}>
                    Who is watching? <span className="text-ink-3">(optional)</span>
                  </label>
                  <textarea
                    id="audience"
                    rows={3}
                    className={cn(field, "mt-2.5 resize-y")}
                    value={values.audience ?? ""}
                    onChange={(e) => set("audience", e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="desiredFeeling" className={labelCls}>
                    What should they feel or do? <span className="text-ink-3">(optional)</span>
                  </label>
                  <textarea
                    id="desiredFeeling"
                    rows={3}
                    className={cn(field, "mt-2.5 resize-y")}
                    value={values.desiredFeeling ?? ""}
                    onChange={(e) => set("desiredFeeling", e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="ref0" className={labelCls}>
                  Reference links <span className="text-ink-3">(optional)</span>
                </label>
                <p className="mt-1.5 text-[0.8125rem] text-ink-3">
                  Anything you like the feel of, including work that is nothing like ours.
                </p>
                <div className="mt-2.5 grid gap-2.5">
                  {(values.references ?? [""]).map((r, i) => (
                    <input
                      key={i}
                      id={i === 0 ? "ref0" : undefined}
                      className={field}
                      value={r}
                      placeholder="https://"
                      onChange={(e) => {
                        const arr = [...(values.references ?? [""])];
                        arr[i] = e.target.value;
                        set("references", arr);
                      }}
                    />
                  ))}
                </div>
                {(values.references ?? []).length < 6 ? (
                  <button
                    type="button"
                    className="label-mono mt-3 text-ink-2 underline underline-offset-4 hover:text-ink"
                    onClick={() => set("references", [...(values.references ?? []), ""])}
                  >
                    Add another link
                  </button>
                ) : null}
                <FieldError errors={errors} name="references" />
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="grid gap-8">
              <fieldset>
                <legend className={labelCls}>Formats</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {FORMATS.map((f) => (
                    <button
                      key={f}
                      type="button"
                      aria-pressed={(values.formats ?? []).includes(f)}
                      onClick={() => toggle("formats", f)}
                      className={chip((values.formats ?? []).includes(f))}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div>
                <label htmlFor="quantity" className={labelCls}>
                  How many, and how long? <span className="text-ink-3">(optional)</span>
                </label>
                <input
                  id="quantity"
                  className={cn(field, "mt-2.5")}
                  placeholder="One 60-second film, plus three cutdowns"
                  value={values.quantity ?? ""}
                  onChange={(e) => set("quantity", e.target.value)}
                />
              </div>
              <fieldset>
                <legend className={labelCls}>Languages</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l}
                      type="button"
                      aria-pressed={(values.languages ?? []).includes(l)}
                      onClick={() => toggle("languages", l)}
                      className={chip((values.languages ?? []).includes(l))}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className={labelCls}>Where does it run?</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {CHANNELS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      aria-pressed={(values.channels ?? []).includes(c)}
                      onClick={() => toggle("channels", c)}
                      className={chip((values.channels ?? []).includes(c))}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <label htmlFor="desiredDate" className={labelCls}>
                  When do you need it? <span className="text-ink-3">(optional)</span>
                </label>
                <input
                  id="desiredDate"
                  className={cn(field, "mt-2.5")}
                  placeholder="Mid-November, for Diwali"
                  value={values.desiredDate ?? ""}
                  onChange={(e) => set("desiredDate", e.target.value)}
                />
              </div>
              <fieldset>
                <legend className={labelCls}>Budget band</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {BUDGET_BANDS.map((b) => (
                    <button
                      key={b}
                      type="button"
                      aria-pressed={values.budgetBand === b}
                      onClick={() => set("budgetBand", values.budgetBand === b ? "" : b)}
                      className={chip(values.budgetBand === b)}
                    >
                      {b}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-[0.8125rem] leading-relaxed text-ink-3">
                  Bands are being finalised. Until then, tell us in your own words on the next step
                  or on WhatsApp — a rough figure saves us both a round trip.
                </p>
              </fieldset>
            </div>
          ) : null}

          {step === 4 ? (
            <div className="grid gap-7">
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelCls}>
                    Your name <span className="text-ink-3">(optional)</span>
                  </label>
                  <input
                    id="name"
                    autoComplete="name"
                    className={cn(field, "mt-2.5")}
                    value={values.name ?? ""}
                    onChange={(e) => set("name", e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="company" className={labelCls}>
                    Company <span className="text-ink-3">(optional)</span>
                  </label>
                  <input
                    id="company"
                    autoComplete="organization"
                    className={cn(field, "mt-2.5")}
                    value={values.company ?? ""}
                    onChange={(e) => set("company", e.target.value)}
                  />
                </div>
              </div>
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label htmlFor="whatsappNumber" className={labelCls}>
                    WhatsApp number
                  </label>
                  <p className="mt-1.5 text-[0.8125rem] text-ink-3">This is where we will reply.</p>
                  <input
                    id="whatsappNumber"
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    aria-describedby={errors.whatsappNumber ? "whatsappNumber-error" : undefined}
                    aria-invalid={Boolean(errors.whatsappNumber)}
                    className={cn(field, "mt-2.5")}
                    placeholder="+91 98765 43210"
                    value={values.whatsappNumber ?? ""}
                    onChange={(e) => set("whatsappNumber", e.target.value)}
                  />
                  <FieldError errors={errors} name="whatsappNumber" />
                </div>
                <div>
                  <label htmlFor="email" className={labelCls}>
                    Email <span className="text-ink-3">(optional, for records)</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={cn(field, "mt-2.5")}
                    value={values.email ?? ""}
                    onChange={(e) => set("email", e.target.value)}
                  />
                  <FieldError errors={errors} name="email" />
                </div>
              </div>
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label htmlFor="country" className={labelCls}>
                    Country <span className="text-ink-3">(optional)</span>
                  </label>
                  <input
                    id="country"
                    autoComplete="country-name"
                    className={cn(field, "mt-2.5")}
                    value={values.country ?? ""}
                    onChange={(e) => set("country", e.target.value)}
                  />
                </div>
                {/* §15.8 — the only way we ever learn an assistant sent them. */}
                <div>
                  <label htmlFor="heardAboutUs" className={labelCls}>
                    How did you hear about us? <span className="text-ink-3">(optional)</span>
                  </label>
                  <input
                    id="heardAboutUs"
                    list="heard-options"
                    className={cn(field, "mt-2.5")}
                    value={values.heardAboutUs ?? ""}
                    onChange={(e) => set("heardAboutUs", e.target.value)}
                  />
                  <datalist id="heard-options">
                    {HEARD_OPTIONS.map((h) => (
                      <option key={h} value={h} />
                    ))}
                  </datalist>
                </div>
              </div>

              <div>
                <label htmlFor="files" className={labelCls}>
                  A deck or references <span className="text-ink-3">(optional)</span>
                </label>
                <p className="mt-1.5 text-[0.8125rem] text-ink-3">
                  PDF, images, video or a slide deck. Up to 25&nbsp;MB each, five files.
                </p>
                <input
                  id="files"
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png,.webp,.mp4,.ppt,.pptx,.doc,.docx"
                  className="mt-2.5 block w-full text-[0.875rem] text-ink-2 file:mr-4 file:border file:border-rule-2 file:bg-paper-2 file:px-4 file:py-2.5 file:font-mono file:text-[0.625rem] file:tracking-[0.15em] file:text-ink file:uppercase hover:file:bg-paper-3"
                  onChange={(e) => void uploadFiles(e.target.files)}
                />
                {uploadState.busy ? (
                  <p className="label-mono mt-3 text-ink-3">Uploading…</p>
                ) : null}
                {uploadState.error ? (
                  <p role="alert" className="mt-3 text-[0.8125rem] text-[#9E3620]">
                    {uploadState.error}
                  </p>
                ) : null}
                {(values.fileUrls ?? []).length > 0 ? (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {(values.fileUrls ?? []).map((k) => (
                      <li key={k} className="label-mono border border-rule-2 px-3 py-2 text-ink-2">
                        {k.split("/").pop()}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              {/* §18 — notice at the point of collection, in plain language. */}
              <div className="border border-rule bg-paper-2 p-5">
                <label className="flex items-start gap-3.5">
                  <input
                    type="checkbox"
                    required
                    className="mt-1 size-4 shrink-0 accent-[#151310]"
                    checked={values.consent === true}
                    aria-describedby={errors.consent ? "consent-error" : undefined}
                    onChange={(e) => set("consent", e.target.checked as never)}
                  />
                  <span className="text-[0.875rem] leading-[1.6] text-ink-2">
                    I am happy for AImaginist Studio to hold these details in order to reply to this
                    brief and discuss the project. They are kept for as long as the enquiry is live
                    and for two years afterwards, and you can ask us to delete them at any time.{" "}
                    <Link href="/legal/privacy" className="underline decoration-naadan underline-offset-4 text-ink">
                      How we handle your data
                    </Link>
                    .
                  </span>
                </label>
                <FieldError errors={errors} name="consent" />
              </div>
            </div>
          ) : null}

          {formError ? (
            <p role="alert" className="mt-8 border border-[#9E3620]/40 bg-[#9E3620]/6 p-4 text-[0.9375rem] text-ink">
              {formError}
            </p>
          ) : null}

          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-rule pt-7">
            {step > 0 ? (
              <Button type="button" variant="ghost" onClick={back}>
                Back
              </Button>
            ) : null}
            {step < STEPS.length - 1 ? (
              <Button type="button" variant="solid" size="lg" onClick={next}>
                Continue
              </Button>
            ) : (
              <Button type="submit" variant="solid" size="lg" disabled={pending}>
                {pending ? "Sending…" : "Send brief"}
              </Button>
            )}
            <span className="label-mono ml-auto text-ink-3">
              Or message us on WhatsApp — it reaches the same place
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
