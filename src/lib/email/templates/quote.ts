import type { BuiltEmail, QuoteEmailData, QuoteLineItem } from "../types";
import { emailLayout, escapeHtml, rowsFromFields } from "../layout";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://bswengineering.com").replace(/\/$/, "");
const PRIMARY = "#990A0A";
const TEXT = "#111111";
const MUTED = "#666666";
const BORDER = "#E8E8E8";
const HEADER_BG = "#F7F7F7";

function productUrl(href?: string) {
  if (!href) return "";
  return href.startsWith("http") ? href : `${SITE_URL}${href}`;
}

function productTable(items: QuoteLineItem[], options: { linked: boolean }) {
  const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);
  const rows = items
    .map((item, index) => {
      const url = options.linked ? productUrl(item.href) : "";
      const name = url
        ? `<a href="${escapeHtml(url)}" style="color:${PRIMARY};text-decoration:none;font-weight:700;">${escapeHtml(item.name)}</a>`
        : `<span style="color:${TEXT};font-weight:700;">${escapeHtml(item.name)}</span>`;
      const note = item.note?.trim()
        ? `<div style="margin-top:6px;color:${MUTED};font-size:12px;line-height:1.45;"><strong style="color:${TEXT};">Note:</strong> ${escapeHtml(item.note.trim())}</div>`
        : "";

      return `
        <tr>
          <td valign="top" style="padding:12px 10px;border-bottom:1px solid ${BORDER};color:${MUTED};font-size:13px;width:36px;">${index + 1}</td>
          <td valign="top" style="padding:12px 10px;border-bottom:1px solid ${BORDER};font-size:13px;font-family:Arial,Helvetica,sans-serif;white-space:nowrap;color:${TEXT};">${escapeHtml(item.partNo || "—")}</td>
          <td valign="top" style="padding:12px 10px;border-bottom:1px solid ${BORDER};font-size:14px;line-height:1.45;">${name}${note}</td>
          <td valign="top" align="right" style="padding:12px 10px;border-bottom:1px solid ${BORDER};font-size:14px;font-weight:700;color:${TEXT};width:56px;">${item.quantity}</td>
        </tr>`;
    })
    .join("");

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:22px;border:1px solid ${BORDER};border-collapse:collapse;">
      <tr>
        <td colspan="4" style="padding:12px 14px;background:${PRIMARY};color:#ffffff;font-size:13px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;">
          Requested products · ${items.length} line${items.length === 1 ? "" : "s"} · ${totalQty} total qty
        </td>
      </tr>
      <tr style="background:${HEADER_BG};">
        <th align="left" style="padding:10px;border-bottom:1px solid ${BORDER};font-size:11px;letter-spacing:0.06em;text-transform:uppercase;color:${MUTED};">#</th>
        <th align="left" style="padding:10px;border-bottom:1px solid ${BORDER};font-size:11px;letter-spacing:0.06em;text-transform:uppercase;color:${MUTED};">Part no.</th>
        <th align="left" style="padding:10px;border-bottom:1px solid ${BORDER};font-size:11px;letter-spacing:0.06em;text-transform:uppercase;color:${MUTED};">Product</th>
        <th align="right" style="padding:10px;border-bottom:1px solid ${BORDER};font-size:11px;letter-spacing:0.06em;text-transform:uppercase;color:${MUTED};">Qty</th>
      </tr>
      ${rows}
      <tr>
        <td colspan="3" align="right" style="padding:12px 10px;background:${HEADER_BG};font-size:13px;font-weight:700;color:${TEXT};text-transform:uppercase;letter-spacing:0.04em;">Total quantity</td>
        <td align="right" style="padding:12px 10px;background:${HEADER_BG};font-size:14px;font-weight:700;color:${PRIMARY};">${totalQty}</td>
      </tr>
    </table>`;
}

export function buildQuoteEmail(data: QuoteEmailData): BuiltEmail {
  const name = `${data.firstName} ${data.lastName}`.trim();
  const productCount = data.items.length;
  const qtyCount = data.items.reduce((sum, item) => sum + item.quantity, 0);
  const productLabel = `${productCount} product${productCount === 1 ? "" : "s"}`;

  const customerFields = {
    Name: name,
    Email: data.email,
    Company: data.company || "",
    Phone: data.phone || "",
    "Project notes": data.message || "",
  };

  const summaryFields = {
    Name: name,
    Company: data.company || "",
    Phone: data.phone || "",
    Email: data.email,
    "Project notes": data.message || "",
  };

  return {
    type: "quote",
    subject: {
      user: "Thank you for your quote request — BSW Engineering",
      admin: `New quote request — ${name} — ${productLabel}`,
    },
    html: {
      user: emailLayout({
        preheader: `Thank you ${data.firstName}. We received your quote request for ${productLabel}.`,
        heading: "Thank you for your request",
        intro: `Hi ${data.firstName}, thank you for requesting a quote from BSW Engineering. We have received the ${productLabel} below (${qtyCount} total quantity). Our sales team will review your requirements and follow up with pricing and next steps.`,
        fieldsHtml: rowsFromFields(summaryFields),
        extraHtml: `${productTable(data.items, { linked: true })}
          <p style="margin:20px 0 0;font-size:14px;line-height:1.6;color:${MUTED};">
            If any item, quantity, or specification is incorrect, reply to this email and we will update the request before quoting.
          </p>`,
        footerNote: "BSW Engineering · Sydney, Australia · sales@bswengineering.com",
      }),
      admin: emailLayout({
        preheader: `Action required: quote request from ${name} for ${productLabel}.`,
        heading: "New quote request",
        intro: `A customer submitted a quote request on the website. ${productLabel} are listed below. Reply directly to this email to contact ${name} at ${data.email}.`,
        fieldsHtml: rowsFromFields(customerFields),
        extraHtml: `${productTable(data.items, { linked: true })}
          <p style="margin:20px 0 0;font-size:14px;line-height:1.6;color:${MUTED};">
            Reply to <a href="mailto:${escapeHtml(data.email)}" style="color:${PRIMARY};font-weight:700;text-decoration:none;">${escapeHtml(data.email)}</a> to send pricing and availability.
          </p>`,
        footerNote: "This notification was generated from a BSW website quote request. Reply to this email to reach the customer.",
      }),
    },
    fields: {
      Name: name,
      Email: data.email,
      Company: data.company || "",
      Phone: data.phone || "",
      Items: productLabel,
      Details: data.message || "",
    },
  };
}
