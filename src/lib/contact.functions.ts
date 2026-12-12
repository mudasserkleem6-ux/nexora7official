import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { brand } from "@/content/site";
import { feedbackCategories, feedbackSchema } from "./contact.schema";
import { sendViaGmail } from "./gmail.server";

export const submitFeedback = createServerFn({ method: "POST" })
  .inputValidator((input) => feedbackSchema.parse(input))
  .handler(async ({ data }) => {
    const { fullName, email, subject, category, message, website } = data;
    const id = crypto.randomUUID();
    const isBot = Boolean(website);

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("feedback_submissions").insert({
      id,
      full_name: fullName,
      email,
      subject,
      category,
      message,
      flagged_as_bot: isBot,
    });
    if (error) {
      console.error("feedback insert failed", error.message);
      return { ok: false as const };
    }
    if (isBot) return { ok: true as const }; // stored, not emailed

    const categoryLabel = feedbackCategories.find((c) => c.value === category)?.label ?? category;
    const notice = {
      subject: "New NEXORA7 feedback message",
      text: `Name: ${fullName}\nEmail: ${email}\nCategory: ${categoryLabel}\nSubject: ${subject}\n\n${message}`,
    };
    // Delivered to the NEXORA7 Gmail inbox; the owner notification is the fallback.
    const delivered = await sendViaGmail({ to: brand.email, replyTo: email, ...notice });
    if (!delivered) {
      await notifyOwner(
        { ...notice, replyTo: email },
        { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `feedback-${id}` },
      );
    }
    return { ok: true as const };
  });
