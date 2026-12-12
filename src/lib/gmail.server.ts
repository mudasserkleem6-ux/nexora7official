import { buildFeedbackRaw, type FeedbackEmail } from "./feedback-email";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_mail/gmail/v1";

/** Sends one email from the linked NEXORA7 Gmail inbox. Returns false (and logs why) on failure. */
export async function sendViaGmail(email: FeedbackEmail): Promise<boolean> {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const gmailKey = process.env["GOOGLE_MAIL_API_KEY"];
  if (!lovableKey || !gmailKey) {
    console.error("Gmail send skipped: connection keys are missing");
    return false;
  }
  try {
    const response = await fetch(`${GATEWAY_URL}/users/me/messages/send`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${lovableKey}`,
        "X-Connection-Api-Key": gmailKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ raw: buildFeedbackRaw(email) }),
    });
    if (!response.ok) {
      console.error(`Gmail send failed [${response.status}]: ${await response.text()}`);
      return false;
    }
    return true;
  } catch (err) {
    console.error("Gmail send failed", err instanceof Error ? err.message : err);
    return false;
  }
}
