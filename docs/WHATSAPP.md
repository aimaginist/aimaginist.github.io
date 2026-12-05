# WhatsApp

§10, as changed by the founder on 5 Dec 2026: **WhatsApp is the main channel,
and email (`hello@aimaginist.in`) is the written route beside it.** Still no
contact form that emails us, no Calendly, no chat widget, no phone-dial link, no
`/contact` page.

Since 5 Dec 2026 the number is `+91 93853 89220` (set as `919385389220`), and
replies run `9 AM–9 PM IST, every day`. Both are GitHub repository variables
(`docs/DEPLOY.md`), and the WhatsApp Business away message must match the hours.

This is a positioning choice, not a limitation. It is how business gets done in
the wedge market, it is instant, and it removes the dead-air gap of "I sent an
email, now I wait".

---

## The two things this covers

1. **Outbound** — click-to-chat links on every CTA. Needs one number.
2. **Inbound** — a WhatsApp notification when a brief is submitted. Needs Meta
   business verification and an approved template. **The site works fully
   without this**, and that fallback was built first on purpose.

---

## 1. Outbound: click-to-chat

Set one variable:

```
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
```

International format, digits only, no `+`, no spaces. A dedicated **WhatsApp
Business** number registered to the business — not a personal handset that can
be lost with the phone.

Everything else is automatic. `src/lib/whatsapp.ts` is the only file that knows
the number; every CTA calls `waLink(surface, subject)`, which produces:

```
https://wa.me/<number>?text=<urlencoded prefill>
```

### Prefills, by surface

| Surface                 | Message                                                                          |
| ----------------------- | -------------------------------------------------------------------------------- |
| Home hero               | Hi AImaginist — I saw your site and I'd like to talk about a project.            |
| Offer page              | Hi AImaginist — I'm interested in _[Offer name]_.                                |
| Case study              | Hi AImaginist — I saw the _[Case study]_ work. I have something similar in mind. |
| Journal                 | Hi AImaginist — I read _[post]_ and I'd like to talk.                            |
| Nav / footer / floating | Hi AImaginist — I'd like to start a conversation.                                |
| `/start` confirmation   | Hi AImaginist — I just sent a brief for _[project]_.                             |

### What is already handled

- **Desktop** — `wa.me` opens WhatsApp Web or the desktop app. The helper line
  says so; there is no custom fallback.
- **Blocked networks** — a real slice of agency and enterprise traffic sits
  behind networks that block `wa.me`. The number renders as **selectable plain
  text** beside the button on desktop so it can be copied to a phone. Plain
  text, not a `tel:` link, on purpose.
- **Accessibility** — real `<a>` elements, `rel="noopener"`, descriptive
  accessible names, visible focus.
- **Mobile** — a persistent floating button, bottom-right, respecting
  safe-area insets, which hides once the footer CTA is on screen so it never
  covers it.
- **Tracking** — a `whatsapp_click` event fires with the source surface as a
  property. This is the primary conversion metric (§23).
- **Before the number exists** — every CTA points at `/start`, drops the
  WhatsApp mark and green, and says the number is pending. Nothing pretends.

---

## 2. Inbound: brief notifications (Cloud API)

### How a brief reaches you today, with nothing configured

1. Submission is written to Postgres. **The database is the source of truth.**
2. `/admin/briefs?token=<ADMIN_TOKEN>` lists every brief, newest first, with a
   `wa.me` link to reply on the number they gave.

That is the whole path, and it needs no Meta approval. Do not wait on the Cloud
API to launch.

### Adding the Cloud API

Meta requires business verification and pre-approved templates for
business-initiated messages, with a 24-hour customer service window for
free-form replies. Expect this to take days, not minutes.

1. Create a Meta Business account and complete **business verification**.
2. Add the WhatsApp product, register the business number, note the
   **Phone Number ID**.
3. Create a permanent **System User token** with `whatsapp_business_messaging`.
4. Submit a message template for approval. Five body variables, in this order:

   ```
   New brief from {{1}} at {{2}}.
   Offer: {{3}}
   Budget: {{4}}
   Full brief: {{5}}
   ```

5. Set:

   ```
   WHATSAPP_CLOUD_TOKEN=...
   WHATSAPP_PHONE_NUMBER_ID=...
   WHATSAPP_NOTIFY_TO=919876543210    # who gets notified
   WHATSAPP_TEMPLATE_NAME=new_brief
   WHATSAPP_TEMPLATE_LANG=en
   ```

`src/lib/notify.ts` picks these up automatically. A notification failure is
logged and swallowed — the brief is already committed by that point, and losing
the notification is survivable where losing the brief is not.

---

## Operational requirements

These are not the website, and they will sink it if ignored.

- Dedicated business number on the **WhatsApp Business app**, with labels,
  quick replies, and an away message that matches the published response hours.
- **Chat backup enabled.**
- Number registered to the business, with recovery access held by more than one
  person.
- **Response hours displayed and honoured.** A brief submitted at 2am and
  answered at 11am is fine. A WhatsApp message unread for two days is worse
  than an email that is.
- **Google Business Profile** needs a phone number and is a significant source
  for local and AI-assistant answers. Create it with the business number — this
  does not violate the rule, which governs what the _site_ surfaces.
