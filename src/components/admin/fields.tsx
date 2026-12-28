"use client";

import { useId } from "react";
import {
  get,
  useFormContext,
  type FieldError as FormFieldError,
  type FieldPath,
} from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { SiteContent } from "@/lib/content/schema";

export type ContentPath = FieldPath<SiteContent>;

export function useFieldError(name: string): string | undefined {
  const { formState } = useFormContext<SiteContent>();
  const error = get(formState.errors, name) as FormFieldError | undefined;
  return error?.message;
}

export function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="text-sm text-red-400">
      {message}
    </p>
  );
}

type TextFieldProps = {
  name: ContentPath;
  label: string;
  hint?: string;
  multiline?: boolean;
  type?: "text" | "email" | "tel" | "url" | "number";
};

export function TextField({
  name,
  label,
  hint,
  multiline,
  type = "text",
}: TextFieldProps) {
  const id = useId();
  const { register } = useFormContext<SiteContent>();
  const error = useFieldError(name);

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {multiline ? (
        <Textarea
          id={id}
          aria-invalid={!!error}
          className="min-h-24"
          {...register(name)}
        />
      ) : type === "number" ? (
        <Input
          id={id}
          type="number"
          aria-invalid={!!error}
          {...register(name, { valueAsNumber: true })}
        />
      ) : (
        <Input
          id={id}
          type={type}
          aria-invalid={!!error}
          {...register(name)}
        />
      )}
      {hint && <p className="text-xs text-white/50">{hint}</p>}
      <FieldError message={error} />
    </div>
  );
}
