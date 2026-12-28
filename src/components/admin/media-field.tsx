"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useFormContext, type FieldPathByValue } from "react-hook-form";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import type { SiteContent } from "@/lib/content/schema";
import { FieldError, useFieldError } from "./fields";
import { uploadToCloudinary } from "./upload";

// Formats that browsers can play or show without conversion.
const ACCEPT = {
  video: ["video/mp4", "video/webm"],
  image: ["image/jpeg", "image/png", "image/webp", "image/avif"],
};

/** A small still from Cloudinary, so a list of videos does not load them all. */
function posterFor(src: string) {
  return src.startsWith("https://res.cloudinary.com/")
    ? src
        .replace("/video/upload/", "/video/upload/so_0,w_480/")
        .replace(/\.\w+$/, ".jpg")
    : undefined;
}

type MediaFieldProps = {
  name: FieldPathByValue<SiteContent, string>;
  label: string;
  kind: "video" | "image";
};

export function MediaField({ name, label, kind }: MediaFieldProps) {
  const id = useId();
  const { register, setValue, watch } = useFormContext<SiteContent>();
  const error = useFieldError(name);
  const src = watch(name) as string;

  const fileInput = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState("");

  // The list can be reordered during an upload, which changes this item's path.
  const latestName = useRef(name);
  useEffect(() => {
    latestName.current = name;
  }, [name]);

  const upload = useRef<AbortController | null>(null);
  useEffect(() => () => upload.current?.abort(), []);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!ACCEPT[kind].includes(file.type)) {
      setUploadError(
        kind === "video"
          ? "Use an MP4 or WebM video."
          : "Use a JPG, PNG, WebP or AVIF image."
      );
      return;
    }

    const controller = new AbortController();
    upload.current = controller;
    setUploadError("");
    setProgress(0);
    try {
      const url = await uploadToCloudinary(
        file,
        kind,
        setProgress,
        controller.signal
      );
      setValue(latestName.current, url, {
        shouldDirty: true,
        shouldValidate: true,
      });
    } catch (err) {
      if (controller.signal.aborted) return;
      setUploadError(err instanceof Error ? err.message : "Upload failed");
    }
    setProgress(null);
  };

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          id={id}
          placeholder="Upload a file or paste a link"
          aria-invalid={!!error}
          {...register(name)}
        />
        <Button
          type="button"
          variant="outline"
          disabled={progress !== null}
          onClick={() => fileInput.current?.click()}
          className="border-brand-secondary bg-transparent text-brand-secondary"
        >
          <Upload /> {progress === null ? "Upload" : `${progress}%`}
        </Button>
        <input
          ref={fileInput}
          type="file"
          accept={ACCEPT[kind].join(",")}
          onChange={handleFile}
          aria-label={`Upload ${label}`}
          className="hidden"
        />
      </div>
      {progress !== null && <Progress value={progress} />}
      <FieldError message={error} />
      <FieldError message={uploadError} />
      {src &&
        !error &&
        (kind === "video" ? (
          <video
            key={src}
            src={src}
            poster={posterFor(src)}
            preload={posterFor(src) ? "none" : "metadata"}
            controls
            muted
            playsInline
            className="aspect-video w-full max-w-sm rounded-lg bg-black object-cover"
          />
        ) : (
          // A plain img, because next/image throws while a link is half typed.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt="Preview"
            className="max-h-60 rounded-lg object-contain"
          />
        ))}
    </div>
  );
}
