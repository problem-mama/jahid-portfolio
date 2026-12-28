import { z } from "zod";

export const SERVICE_ICONS = [
  "home",
  "moon",
  "snowflake",
  "sparkles",
  "chart",
  "cart",
  "video",
  "music",
  "heart",
  "star",
] as const;

const isLocalPath = (value: string) => /^\/(?!\/)/.test(value);

const isHttpsUrl = (value: string, host?: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (!host || url.hostname === host);
  } catch {
    return false;
  }
};

const id = z.string().min(1);
const text = z.string().trim();
const required = text.min(1, "Required");

const link = text.refine((v) => isHttpsUrl(v), "Must start with https://");
const video = text.refine(
  (v) => isLocalPath(v) || isHttpsUrl(v),
  "Upload a video or paste an https:// link"
);
// next/image throws on hosts that are not listed in next.config.ts
const photo = text.refine(
  (v) => isLocalPath(v) || isHttpsUrl(v, "res.cloudinary.com"),
  "Upload a photo or paste a https://res.cloudinary.com link"
);

/** `highlight` is the part shown in the gradient color. */
const heading = z.object({ before: text, highlight: required, after: text });

export const siteContentSchema = z.object({
  hero: z.object({
    highlight: required,
    title: text,
    subtitle: text,
    video,
  }),
  about: z.object({
    heading,
    bio: required,
    photo,
    stats: z.array(z.object({ id, title: required, count: required })),
  }),
  portfolio: z.object({
    heading,
    categories: z.array(
      z.object({
        id,
        name: required,
        videos: z.array(z.object({ id, title: required, src: video })),
      })
    ),
  }),
  services: z.object({
    heading,
    items: z.array(
      z.object({
        id,
        icon: z.enum(SERVICE_ICONS),
        title: required,
        description: required,
      })
    ),
  }),
  testimonials: z.object({
    heading,
    intro: text,
    items: z.array(
      z.object({
        id,
        name: required,
        role: text,
        company: text,
        content: required,
        rating: z
          .number("Enter a number from 1 to 5")
          .int("Use a whole number")
          .min(1, "Minimum is 1")
          .max(5, "Maximum is 5"),
      })
    ),
  }),
  contact: z.object({
    heading,
    intro: text,
    email: text.pipe(z.email("Enter a valid email")),
    phone: text.regex(
      /^\+?[\d\s()-]{7,20}$/,
      "Enter a phone number with country code"
    ),
    instagram: link,
    x: link,
    linkedin: link,
  }),
  faq: z.object({
    heading,
    intro: text,
    items: z.array(z.object({ id, question: required, answer: required })),
  }),
});

export type SiteContent = z.infer<typeof siteContentSchema>;
export type Heading = z.infer<typeof heading>;
export type ServiceIcon = (typeof SERVICE_ICONS)[number];
