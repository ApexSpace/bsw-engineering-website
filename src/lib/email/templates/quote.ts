import type { BuiltEmail, QuoteEmailData } from "../types";
import { emailLayout, rowsFromFields } from "../layout";

export function buildQuoteEmail(data: QuoteEmailData): BuiltEmail {
  const name = `${data.firstName} ${data.lastName}`.trim();
  const fields = {
    Name: name,
    Email: data.email,
    Company: data.company || "",
    Phone: data.phone || "",
    Product: data.product || "",
    Quantity: data.quantity || "",
    Details: data.message,
  };

  return {
    type: "quote",
    subject: {
      user: "Your quote request — BSW Engineering",
      admin: `New quote request from ${name}${data.product ? ` · ${data.product}` : ""}`,
    },
    html: {
      user: emailLayout({
        preheader: "We received your quote request and will prepare a response.",
        heading: "Quote request received",
        intro: `Hi ${data.firstName}, thank you for requesting a quote from BSW Engineering. Our sales team is reviewing your requirements and will follow up with pricing and next steps.`,
        fieldsHtml: rowsFromFields(fields),
      }),
      admin: emailLayout({
        preheader: `New quote request from ${name}`,
        heading: "New quote request",
        intro: "A visitor requested a quote from the website. Review the details below and reply to the sender email.",
        fieldsHtml: rowsFromFields(fields),
        footerNote: "This notification was generated from a BSW website quote request.",
      }),
    },
    fields,
  };
}
