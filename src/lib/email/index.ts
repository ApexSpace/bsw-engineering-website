import { buildContactEmail } from "./templates/contact";
import { buildQuoteEmail } from "./templates/quote";
import { sendContactEmail, sendQuoteEmail } from "./send";

export type { ContactEmailData, QuoteEmailData, QuoteLineItem, SendEmailResult, EmailType } from "./types";
export { buildContactEmail, buildQuoteEmail, sendContactEmail, sendQuoteEmail };
