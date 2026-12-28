import type { Heading } from "@/lib/content/schema";

/** Section heading text with its highlighted part in the brand gradient. */
export function HeadingText({ heading }: { heading: Heading }) {
  return (
    <>
      {heading.before && `${heading.before} `}
      <span className="gradient-text10">{heading.highlight}</span>
      {heading.after && ` ${heading.after}`}
    </>
  );
}
