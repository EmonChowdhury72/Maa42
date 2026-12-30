import { z } from "astro/zod";
import { areas } from "./research.ts";

export const formats = [
  "Peer-Reviewed Articles",
  "Preprints",
  "Working Papers",
  "Conference Presentations",
  "Research Protocols",
  "Technical Reports",
] as const;

const text = z.string().trim().min(1);
const https = z.url({ protocol: /^https$/ }).refine((value) => {
  const url = new URL(value);
  return !url.username && !url.password;
});
const identifier = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("doi"),
    value: z.string().regex(/^10\.\d{4,9}\/\S+$/),
  }),
  z.object({ kind: z.literal("url"), value: https }),
]);
export const publication = z
  .strictObject({
    id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: text,
    authors: z.array(text).nonempty(),
    date: z.iso.date(),
    venue: text,
    type: z.enum(formats),
    area: z.enum(areas),
    abstract: text,
    identifier,
    review: z.enum([
      "Peer reviewed",
      "Not peer reviewed",
      "Review status unconfirmed",
    ]),
    limitations: text,
    // Human sign-off in the private editorial process must precede inclusion.
    attribution: z.literal("Maa42 confirmed"),
    linkCheckedOn: z.iso.date(),
    approved: z.literal(true),
  })
  .refine(
    (record) => record.type !== formats[0] || record.review === "Peer reviewed",
    "An article in the peer-reviewed category needs confirmed peer review.",
  )
  .refine(
    (record) => record.type !== formats[1] || record.review !== "Peer reviewed",
    "List a reviewed article separately from a preprint.",
  );

export type Publication = z.infer<typeof publication>;
export function sourceURL({ kind, value }: Publication["identifier"]) {
  return kind === "doi"
    ? "https://doi.org/" + value.split("/").map(encodeURIComponent).join("/")
    : value;
}
export const library = z
  .array(publication)
  .refine(
    (items) =>
      new Set(items.map((item) => item.id)).size === items.length &&
      new Set(items.map((item) => sourceURL(item.identifier))).size ===
        items.length,
    "Duplicate publication or source.",
  )
  .transform((items) => items.sort((a, b) => b.date.localeCompare(a.date)));

// Only approved public metadata. Keep working drafts outside the public project.
export const publications = library.parse([]);
