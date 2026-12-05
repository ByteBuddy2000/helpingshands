import { BRAND_CONTACT } from "@/data/aboutData"
import nodemailer from "nodemailer"
import { NextResponse } from "next/server"
import { randomUUID } from "node:crypto"
import z from "zod"

export const runtime = "nodejs"

const entrySchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  country: z.string().trim().min(2).max(100),
  countryCode: z
    .string()
    .trim()
    .regex(/^[A-Z]{2}$/),
  phone: z.string().trim().min(5).max(30),
  isAdult: z.literal(true),
  oneEntryConfirmed: z.literal(true),
  termsAccepted: z.literal(true),
})

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body." },
      { status: 400 }
    )
  }

  const parsed = entrySchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, message: "Please check your entry details." },
      { status: 400 }
    )
  }

  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    SMTP_USER,
    SMTP_PASS,
    SMTP_FROM_NAME,
    SMTP_FROM_EMAIL,
    SMTP_RECEIPTIENT_EMAIL,
  } = process.env

  const port = Number(SMTP_PORT)
  if (
    !SMTP_HOST ||
    !SMTP_USER ||
    !SMTP_PASS ||
    !SMTP_FROM_EMAIL ||
    !SMTP_RECEIPTIENT_EMAIL ||
    !Number.isInteger(port) ||
    port <= 0
  ) {
    console.error("SMTP configuration is missing or invalid.")
    return NextResponse.json(
      { success: false, message: "Email service is not configured." },
      { status: 500 }
    )
  }

  const { fullName, email, country, countryCode, phone } = parsed.data
  const receiptCode = `HHC-2026-${randomUUID().slice(0, 8).toUpperCase()}`

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: SMTP_SECURE === "true",
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    })

    await transporter.sendMail({
      from: {
        name: SMTP_FROM_NAME || BRAND_CONTACT.shortName,
        address: SMTP_FROM_EMAIL,
      },
      to: SMTP_RECEIPTIENT_EMAIL,
      replyTo: email,
      subject: "Christmas Giveaway 2026 entry",
      text: [
        "A Christmas Giveaway 2026 entry was submitted.",
        "",
        `Entry reference: ${receiptCode}`,
        `Full name: ${fullName}`,
        `Email: ${email}`,
        `Country / region: ${country} (${countryCode})`,
        `Phone: ${phone}`,
        "",
        "Eligibility confirmations:",
        `At least 18 years old: ${parsed.data.isAdult ? "Yes" : "No"}`,
        `One entry confirmed: ${parsed.data.oneEntryConfirmed ? "Yes" : "No"}`,
        `Terms accepted: ${parsed.data.termsAccepted ? "Yes" : "No"}`,
      ].join("\n"),
    })

    return NextResponse.json({ success: true, receiptCode })
  } catch (error) {
    console.error(
      "Failed to send campaign entry email:",
      error instanceof Error ? error.message : "Unknown email delivery error."
    )
    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit your entry. Please try again.",
      },
      { status: 500 }
    )
  }
}
