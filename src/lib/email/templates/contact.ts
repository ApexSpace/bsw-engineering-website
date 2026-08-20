import type { BuiltEmail, ContactEmailData } from "../types";
import { departmentLabels, emailLayout, rowsFromFields } from "../layout";

export function buildContactEmail(data: ContactEmailData): BuiltEmail {
  const name = `${data.firstName} ${data.lastName}`.trim();
  const department = departmentLabels[data.department] || data.department;
  const fields = {
    Name: name,
    Email: data.email,
    Department: department,
    Message: data.message,
  };

  return {
    type: "contact",
    subject: {
      user: "We received your enquiry — BSW Engineering",
      admin: `New contact enquiry from ${name}`,
    },
    html: {
      user: emailLayout({
        preheader: "Thanks for contacting BSW Engineering. Our team will reply shortly.",
        heading: "Enquiry received",
        intro: `Hi ${data.firstName}, thank you for contacting BSW Engineering. We have received your message and a member of our team will get back to you shortly.`,
        fieldsHtml: rowsFromFields(fields),
      }),
      admin: emailLayout({
        preheader: `New website enquiry from ${name}`,
        heading: "New contact enquiry",
        intro: "A visitor submitted the contact form on bswengineering.com. Reply directly to the sender email below.",
        fieldsHtml: rowsFromFields(fields),
        footerNote: "This notification was generated from the BSW website contact form.",
      }),
    },
    fields,
  };
}
