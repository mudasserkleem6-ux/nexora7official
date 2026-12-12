/** Builds the Gmail-ready (base64url RFC 2822) notification for one feedback message. */
export type FeedbackEmail = {
  to: string;
  replyTo: string;
  subject: string;
  text: string;
};

const b64 = (s: string) =>
  btoa(Array.from(new TextEncoder().encode(s), (b) => String.fromCharCode(b)).join(""));
const header = (v: string) => (/^[\x20-\x7E]*$/.test(v) ? v : `=?UTF-8?B?${b64(v)}?=`);
const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ").trim();
const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function buildFeedbackMime({ to, replyTo, subject, text }: FeedbackEmail): string {
  const boundary = `nx-${crypto.randomUUID()}`;
  const html = escapeHtml(text).replace(/\r?\n/g, "<br>\r\n");
  return [
    `To: ${oneLine(to)}`,
    `Reply-To: ${oneLine(replyTo)}`,
    `Subject: ${header(oneLine(subject))}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    b64(text),
    `--${boundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    b64(html),
    `--${boundary}--`,
  ].join("\r\n");
}

export function buildFeedbackRaw(email: FeedbackEmail): string {
  return b64(buildFeedbackMime(email)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
