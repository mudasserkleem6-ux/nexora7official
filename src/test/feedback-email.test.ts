import { describe, expect, it } from "vitest";
import { buildFeedbackMime } from "@/lib/feedback-email";

describe("feedback email", () => {
  it("goes to the given inbox and replies go to the sender", () => {
    const mime = buildFeedbackMime({
      to: "nexora07official@gmail.com",
      replyTo: "fan@example.com",
      subject: "New NEXORA7 feedback message",
      text: "Hello",
    });
    expect(mime).toContain("To: nexora07official@gmail.com\r\n");
    expect(mime).toContain("Reply-To: fan@example.com\r\n");
  });

  it("cannot be given extra recipients through line breaks", () => {
    const mime = buildFeedbackMime({
      to: "nexora07official@gmail.com",
      replyTo: "fan@example.com\r\nBcc: someone@else.com",
      subject: "Hi\r\nBcc: x@y.com",
      text: "Hello",
    });
    expect(mime).not.toMatch(/^Bcc:/m);
  });
});
