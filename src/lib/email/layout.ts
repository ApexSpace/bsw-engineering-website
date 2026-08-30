const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://bswengineering.com").replace(/\/$/, "");
const LOGO_URL = `${SITE_URL}/assets/logo/bsw-logo.png`;
const PRIMARY = "#990A0A";
const TEXT = "#111111";
const MUTED = "#666666";
const BORDER = "#E8E8E8";
const BG = "#F7F7F7";

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function rowsFromFields(fields: Record<string, string>) {
  return Object.entries(fields)
    .filter(([, value]) => Boolean(value?.trim()))
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid ${BORDER};width:34%;font-weight:700;color:${TEXT};font-size:13px;text-transform:uppercase;letter-spacing:0.04em;">${escapeHtml(label)}</td>
          <td style="padding:10px 0;border-bottom:1px solid ${BORDER};color:${MUTED};font-size:14px;white-space:pre-wrap;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join("");
}

export function emailLayout(options: {
  preheader: string;
  heading: string;
  intro: string;
  fieldsHtml?: string;
  extraHtml?: string;
  footerNote?: string;
}) {
  const { preheader, heading, intro, fieldsHtml, extraHtml, footerNote } = options;

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(heading)}</title>
  </head>
  <body style="margin:0;padding:0;background:${BG};font-family:Arial,Helvetica,sans-serif;color:${TEXT};">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BG};padding:32px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:100%;background:#ffffff;border:1px solid ${BORDER};">
            <tr>
              <td style="background:${PRIMARY};padding:18px 28px;">
                <img src="${LOGO_URL}" alt="BSW Engineering" height="40" style="display:block;height:40px;width:auto;background:#ffffff;padding:6px 10px;" />
              </td>
            </tr>
            <tr>
              <td style="padding:32px 28px 8px;">
                <h1 style="margin:0 0 12px;font-size:24px;line-height:1.2;letter-spacing:0.04em;text-transform:uppercase;">${escapeHtml(heading)}</h1>
                <div style="width:48px;height:3px;background:${PRIMARY};margin-bottom:18px;"></div>
                <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:${MUTED};">${escapeHtml(intro)}</p>
                ${
                  fieldsHtml
                    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${fieldsHtml}</table>`
                    : ""
                }
                ${extraHtml || ""}
              </td>
            </tr>
            <tr>
              <td style="padding:8px 28px 28px;">
                <p style="margin:24px 0 0;font-size:13px;line-height:1.6;color:${MUTED};">
                  ${footerNote || "BSW Engineering · Sydney, Australia · sales@bswengineering.com"}
                </p>
              </td>
            </tr>
            <tr>
              <td style="background:#111111;padding:14px 28px;color:#ffffff;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;">
                BSW Engineering
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export const departmentLabels: Record<string, string> = {
  general: "General Inquiry",
  engineering: "Engineering Division",
  technology: "Technology Division",
  support: "Technical Support",
};
