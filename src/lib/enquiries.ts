import { z } from "zod";

// Client-safe enquiry schemas and labels shared by the public forms and the admin area.

export const enquiryStatuses = ["new", "contacted", "quoted", "converted", "closed"] as const;
export type EnquiryStatus = (typeof enquiryStatuses)[number];
export const statusLabel: Record<EnquiryStatus, string> = {
  new: "New",
  contacted: "Contacted",
  quoted: "Quoted",
  converted: "Converted",
  closed: "Closed",
};

export const enquiryKinds = ["quote", "contact"] as const;
export type EnquiryKind = (typeof enquiryKinds)[number];
export const kindLabel: Record<EnquiryKind, string> = { quote: "Quote request", contact: "Contact message" };

const UK_POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : undefined));

const base = {
  category: z.string().trim().min(1, "Choose a category").max(60),
  name: z.string().trim().min(2, "Enter your name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255),
  phone: optionalText(30).refine((v) => !v || /^[+\d][\d\s()-]{6,29}$/.test(v), "Enter a valid phone number"),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(2000),
};

export const quoteSchema = z.object({
  ...base,
  postcode: optionalText(10).refine((v) => !v || UK_POSTCODE.test(v), "Enter a full UK postcode"),
  address: optionalText(300),
});

export const contactSchema = z.object(base);

export const submissionSchema = z.discriminatedUnion("mode", [
  quoteSchema.extend({ mode: z.literal("quote"), website: z.string().max(200).optional(), elapsedMs: z.number() }),
  contactSchema.extend({ mode: z.literal("contact"), website: z.string().max(200).optional(), elapsedMs: z.number() }),
]);
export type Submission = z.infer<typeof submissionSchema>;

export const normalisePostcode = (p: string) => {
  const s = p.replace(/\s+/g, "").toUpperCase();
  return `${s.slice(0, -3)} ${s.slice(-3)}`;
};
