export type EmailType = "contact" | "quote";

export type EmailAudience = "user" | "admin";

export interface ContactEmailData {
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  message: string;
}

export interface QuoteEmailData {
  firstName: string;
  lastName: string;
  email: string;
  company?: string;
  phone?: string;
  product?: string;
  quantity?: string;
  message: string;
}

export type EmailPayload = ContactEmailData | QuoteEmailData;

export interface BuiltEmail {
  type: EmailType;
  subject: {
    user: string;
    admin: string;
  };
  html: {
    user: string;
    admin: string;
  };
  fields: Record<string, string>;
}

export interface SendEmailResult {
  ok: boolean;
  message: string;
}
