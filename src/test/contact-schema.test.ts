import { describe, expect, it } from "vitest";
import { feedbackSchema } from "@/lib/contact.schema";

const valid = {
  fullName: "Ayesha Khan",
  email: "ayesha@example.com",
  subject: "Feature idea",
  category: "feedback",
  message: "Please add a dark reading mode to World News.",
};

describe("feedback form rules", () => {
  it("accepts a complete message", () => {
    expect(feedbackSchema.safeParse(valid).success).toBe(true);
  });

  it("requires full name, email, subject and message", () => {
    for (const field of ["fullName", "email", "subject", "message"] as const) {
      expect(feedbackSchema.safeParse({ ...valid, [field]: "" }).success).toBe(false);
    }
  });

  it("rejects an invalid email address", () => {
    expect(feedbackSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("only allows the four existing categories", () => {
    expect(feedbackSchema.safeParse({ ...valid, category: "billing" }).success).toBe(false);
    for (const category of ["general", "support", "feedback", "other"]) {
      expect(feedbackSchema.safeParse({ ...valid, category }).success).toBe(true);
    }
  });
});
