import * as runtime from "react/jsx-runtime";
import Image from "next/image";
import Link from "next/link";

/**
 * Velite compiles MDX to a function body. Evaluating it here — in a server
 * component — means the finished HTML is in the initial response, which is
 * what §15.3 requires: several retrieval agents do not execute JavaScript,
 * and content that only appears after hydration does not exist to them.
 */
/* Compiled once per body and cached, so the component identity is stable
   across renders rather than being created during one. */
const cache = new Map<string, React.ComponentType<{ components: unknown }>>();

function getMDXComponent(code: string) {
  const hit = cache.get(code);
  if (hit) return hit;
  const fn = new Function(code);
  const Component = fn({ ...runtime }).default;
  cache.set(code, Component);
  return Component;
}

const components = {
  a: ({ href = "", ...props }: React.ComponentProps<"a">) =>
    href.startsWith("/") ? (
      <Link href={href} {...props} />
    ) : (
      <a href={href} rel="noopener" target={href.startsWith("http") ? "_blank" : undefined} {...props} />
    ),
  img: ({ src = "", alt = "", ...props }: React.ComponentProps<"img">) => (
    <Image
      src={String(src)}
      alt={alt}
      width={1200}
      height={675}
      sizes="(max-width: 900px) 100vw, 760px"
      className="h-auto w-full"
      {...(props as Record<string, unknown>)}
    />
  ),
};

export function MDXContent({ code }: { code: string }) {
  const Component = getMDXComponent(code);
  /* The rule guards against components losing state when their identity
     changes between renders. Neither half applies here: this is a server
     component, so there is no state to lose, and the compiled component is
     cached by its own source so its identity is stable anyway. This is the
     documented Velite pattern for compiled MDX. */
  // eslint-disable-next-line react-hooks/static-components
  return <Component components={components} />;
}
