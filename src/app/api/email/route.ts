import { NextResponse } from "next/server";
import { z } from "zod";
import { buildContactEmail, buildQuoteEmail } from "@/lib/email";
import { deliverBuiltEmail } from "@/lib/email/server";

const contactSchema = z.object({
  type: z.literal("contact"),
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(160),
  department: z.enum(["general", "engineering", "technology", "support"]),
  message: z.string().trim().min(1).max(5000),
});

const quoteSchema = z.object({
  type: z.literal("quote"),
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(160),
  company: z.string().trim().max(160).optional(),
  phone: z.string().trim().max(40).optional(),
  product: z.string().trim().max(200).optional(),
  quantity: z.string().trim().max(40).optional(),
  message: z.string().trim().min(1).max(5000),
});

const payloadSchema = z.discriminatedUnion("type", [contactSchema, quoteSchema]);

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = payloadSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: "Invalid form data." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const built =
      data.type === "contact"
        ? buildContactEmail(data)
        : buildQuoteEmail(data);

    await deliverBuiltEmail(built, data.email);

    return NextResponse.json({
      ok: true,
      message: "Email sent successfully.",
    });
  } catch (error) {
    console.error("[email]", error);
    return NextResponse.json(
      { ok: false, message: "Unable to send email. Please try again later." },
      { status: 500 }
    );
  }
}
