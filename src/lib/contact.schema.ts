import { z } from "zod";

export const feedbackCategories = [
  { value: "general", label: "General Inquiry" },
  { value: "support", label: "Technical Support" },
  { value: "feedback", label: "Feedback & Suggestions" },
  { value: "other", label: "Other" },
] as const;

const categoryValues = feedbackCategories.map((c) => c.value) as [string, ...string[]];

/** Shared by the form (instant messages) and the server (the check that counts). */
export const feedbackSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(100, "Name must be under 100 characters"),
  email: z.string().trim().email("Please enter a valid email address").max(255, "Email must be under 255 characters"),
  subject: z.string().trim().min(3, "Please add a subject").max(150, "Subject must be under 150 characters"),
  category: z.enum(categoryValues, { message: "Please choose a category" }),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters")
    .max(2000, "Message must be under 2000 characters"),
  // Hidden field a person never fills in; bots usually do.
  website: z.string().max(200).optional(),
});

export type FeedbackInput = z.infer<typeof feedbackSchema>;
