"use client";

import { TextField } from "./fields";

type Section =
  | "about"
  | "portfolio"
  | "services"
  | "testimonials"
  | "contact"
  | "faq";

/** A section title in three parts; the middle part gets the gradient color. */
export function HeadingFields({ section }: { section: Section }) {
  return (
    <fieldset className="space-y-3">
      <legend className="font-semibold">Section title</legend>
      <div className="grid gap-4 sm:grid-cols-3">
        <TextField name={`${section}.heading.before`} label="Before" />
        <TextField name={`${section}.heading.highlight`} label="Colored part" />
        <TextField name={`${section}.heading.after`} label="After" />
      </div>
    </fieldset>
  );
}
