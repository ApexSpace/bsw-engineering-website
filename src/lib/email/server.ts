import nodemailer from "nodemailer";
import type { BuiltEmail } from "./types";

function requireEnv(name: string) {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

export function createSmtpTransport() {
  const port = Number(process.env.SMTP_PORT || 465);
  const encryption = (process.env.SMTP_ENCRYPTION || "ssl").toLowerCase();

  return nodemailer.createTransport({
    host: requireEnv("SMTP_HOST"),
    port,
    secure: encryption === "ssl" || port === 465,
    auth: {
      user: requireEnv("SMTP_USER"),
      pass: requireEnv("SMTP_PASS"),
    },
  });
}

export async function deliverBuiltEmail(email: BuiltEmail, recipientEmail: string) {
  const transport = createSmtpTransport();
  const fromEmail = process.env.SMTP_FROM_EMAIL?.trim() || requireEnv("SMTP_USER");
  const fromName = process.env.SMTP_FROM_NAME?.trim() || "BSW Engineering";
  const adminEmail = process.env.SMTP_ADMIN_EMAIL?.trim() || fromEmail;
  const from = `"${fromName}" <${fromEmail}>`;

  await transport.sendMail({
    from,
    to: recipientEmail,
    subject: email.subject.user,
    html: email.html.user,
    text: email.html.user.replace(/<[^>]+>/g, " "),
  });

  await transport.sendMail({
    from,
    to: adminEmail,
    replyTo: recipientEmail,
    subject: email.subject.admin,
    html: email.html.admin,
    text: email.html.admin.replace(/<[^>]+>/g, " "),
  });
}
