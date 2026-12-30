import { z } from "astro/zod";
// Only reviewed public records enter these arrays. Never include private drafts or proof of identity.
const text = z.string().trim().min(1);
const https = z
  .url({ protocol: /^https$/ })
  .refine((url) => !new URL(url).username && !new URL(url).password);
const gate = { published: z.literal(true), approvedOn: z.iso.date() };
const identity = {
  ...gate,
  name: text,
  designation: text,
  bio: text,
  consent: z.literal(true),
  founderApproved: z.literal(true),
  portrait: z
    .string()
    .regex(/^\/people\/[a-z0-9-]+\.(webp|avif)$/)
    .optional(),
  professionalURL: https.optional(),
};
export const leader = z.strictObject({
  ...identity,
  group: z.enum([
    "Founding team",
    "Executive leadership",
    "Engineering and product",
    "Clinical and research",
  ]),
});
export const advisor = z.strictObject({
  ...identity,
  appointmentConfirmed: z.literal(true),
  group: z.enum([
    "Clinical medicine",
    "Artificial intelligence and technology",
    "Scientific research",
    "Business and entrepreneurship",
    "Public health",
  ]),
});
export const position = z.strictObject({
  ...gate,
  confirmed: z.literal(true),
  kind: z.enum(["Employment", "Research internship"]),
  title: text,
  location: text,
  summary: text,
  closes: z.iso.date(),
  applicationURL: https,
});
export type Person = z.infer<typeof leader> | z.infer<typeof advisor>;
export const leadership = leader.array().parse([]);
export const advisors = advisor.array().parse([]);
export const jobs = position
  .array()
  .parse([])
  .filter((job) => job.closes >= new Date().toISOString().slice(0, 10));

export const subjects = [
  [
    "Pregnancy and maternal wellbeing",
    "Preparing questions for appointments and finding support during pregnancy.",
  ],
  [
    "Postpartum recovery",
    "Life in the first weeks after birth and preparing for follow-up visits.",
  ],
  [
    "Maternal mental wellbeing",
    "Conversations about emotional wellbeing and finding qualified support.",
  ],
  [
    "Maternal nutrition",
    "Making sense of food information and identifying questions for a qualified professional.",
  ],
  [
    "Family and caregiver support",
    "Shared responsibilities, privacy and the mother’s preferences.",
  ],
  [
    "Navigating healthcare services",
    "Understanding care settings, preparing for visits and finding local services.",
  ],
] as const;
export const insightTypes = [
  "Company announcements",
  "Product development updates",
  "Technology perspectives",
  "Maternal healthcare perspectives",
  "Organizational milestones",
] as const;
const article = {
  ...gate,
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: text,
  summary: text,
  author: text,
  publishedOn: z.iso.date(),
  sections: z.array(z.strictObject({ heading: text, body: text })).nonempty(),
};
export const education = z
  .strictObject({
    ...article,
    kind: z.literal("education"),
    topic: z.enum(subjects.map(([title]) => title)),
    clinicalReview: z.strictObject({
      reviewer: text,
      role: text,
      reviewedOn: z.iso.date(),
      approved: z.literal(true),
    }),
    references: z
      .array(z.strictObject({ label: text, href: https }))
      .nonempty(),
  })
  .refine(
    (item) => item.clinicalReview.reviewedOn <= item.publishedOn,
    "Obtain review before publishing.",
  );
export const insight = z.strictObject({
  ...article,
  kind: z.literal("insight"),
  topic: z.enum(insightTypes),
});
export type Article = z.infer<typeof education> | z.infer<typeof insight>;
export const catalogue = z
  .array(z.union([education, insight]))
  .refine(
    (rows) => new Set(rows.map((row) => row.slug)).size === rows.length,
    "Duplicate article slug",
  );
export const articles = catalogue
  .parse([])
  .sort((a, b) => b.publishedOn.localeCompare(a.publishedOn));
