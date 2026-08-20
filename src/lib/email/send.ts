import type { ContactEmailData, QuoteEmailData, SendEmailResult } from "./types";

async function postEmail(body: Record<string, unknown>): Promise<SendEmailResult> {
  const response = await fetch("/api/email", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  let payload: { ok?: boolean; message?: string } = {};
  try {
    payload = await response.json();
  } catch {
    payload = {};
  }

  if (!response.ok || payload.ok === false) {
    throw new Error(payload.message || "Unable to send email. Please try again.");
  }

  return {
    ok: true,
    message: payload.message || "Email sent successfully.",
  };
}

export async function sendContactEmail(data: ContactEmailData): Promise<SendEmailResult> {
  return postEmail({ type: "contact", ...data });
}

export async function sendQuoteEmail(data: QuoteEmailData): Promise<SendEmailResult> {
  return postEmail({ type: "quote", ...data });
}
