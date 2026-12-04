// GovernanceAndContactSection.tsx

"use client"

import { useState } from "react"
import { Mail, MapPin, ShieldCheck, ArrowUpRight } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Separator } from "@/components/ui/separator"
import { RevealFromBottom } from "../ScrollReveal"
import Link from "next/link"
import type { InfoModalKey } from "@/data/aboutData"

const CAMPAIGN_ORG = {
  name: "Helping Hands Company",
  branch: "UK Branch",
  email: "info@helpinghand.site",
  theme: "Sharing Love, Hope and Happiness This Christmas",
  campaign: "Christmas Giveaway Campaign 2026",
}

const GOVERNANCE_POLICIES = [
  {
    id: "terms",
    title: "Official Terms & Conditions",
    summary:
      "Participation requirements, eligibility criteria, prize allocation and the rules governing the Christmas Giveaway.",
    points: [
      "Campaign Organisation: The Christmas Giveaway is organised by Helping Hands Company — UK Branch. The organisation is responsible for administering the campaign in accordance with its published rules.",
      "Campaign Period: Entries open on 1 December 2026 and close on 23 December 2026 at 23:59 GMT, subject to the published campaign schedule.",
      "Eligibility: Participants must be at least 18 years old and satisfy the campaign's stated residency and eligibility requirements.",
      "Free Participation: No purchase, entry fee or financial contribution is required to participate. Entry does not require the purchase of any product or service.",
      "Entry Limit: Each eligible individual may submit one entry during the campaign period. Duplicate, fraudulent, automated or deliberately manipulated submissions may be disqualified.",
      "Prize Allocation: The campaign features the published prize categories and corresponding monetary values. All prizes remain subject to eligibility verification and the applicable campaign conditions.",
      "Winner Selection: Eligible entries will be considered through the selection process described in the official campaign rules. The process, selection records and relevant decisions will be documented by the campaign organisers.",
      "Winner Notification: Selected participants will be contacted through the contact information provided during registration. Participants may be required to complete reasonable identity and eligibility verification.",
      "Prize Claims: Winners will receive instructions through official campaign communication channels. No payment, release fee, processing charge or delivery fee is required to claim an awarded prize.",
      "Disqualification: The organisers reserve the right to reject entries that contain materially inaccurate information, breach the published rules or involve attempted manipulation of the selection process.",
      "Campaign Amendments: Any material change to campaign arrangements, dates or participation conditions will be communicated through the official campaign website.",
      "Publicity and Consent: A winner's name, image or testimonial will only be published where appropriate consent has been obtained and applicable privacy requirements have been satisfied.",
      "Final Decisions: Campaign decisions will be made in accordance with the published Terms & Conditions and applicable law. Participants retain any statutory rights available to them."
    ],
  },
  {
    id: "privacy",
    title: "Privacy Notice & Data Protection",
    summary:
      "How participant information is collected, used, protected and retained throughout the campaign.",
    points: [
      "Information We Collect: Information submitted through the campaign registration form, including full name, email address, telephone number and country or region of residence.",
      "Purpose of Collection: Participant information is used to administer entries, assess eligibility, prevent duplicate submissions, communicate campaign updates and contact selected winners.",
      "Data Minimisation: Only information reasonably necessary for campaign administration and verification will be requested.",
      "Data Security: Appropriate technical and organisational safeguards will be implemented to protect participant information against unauthorised access, disclosure, alteration or loss.",
      "Information Sharing: Personal information will not be sold or made available for unrelated commercial marketing. Where necessary, information may be shared with authorised service providers supporting campaign administration, subject to appropriate safeguards.",
      "Data Retention: Personal information will be retained only for as long as necessary for campaign administration, verification, legitimate record-keeping and applicable legal obligations.",
      "Participant Rights: Subject to applicable data protection law, participants may request access to their personal information, correction of inaccurate details, deletion or restriction of processing where applicable.",
      "Marketing Communications: Participation does not automatically constitute consent to unrelated promotional communications. Separate consent will be obtained where required.",
      "Cookies and Website Usage: The campaign website may use essential cookies and limited analytics technologies to support functionality, security and website performance. Additional tracking technologies will be subject to applicable consent requirements.",
      "Privacy Enquiries: Participants may direct privacy-related questions or requests to the official campaign contact email."
    ],
  },
  {
    id: "security",
    title: "Fraud Prevention & Participant Protection",
    summary:
      "Important safeguards to help participants identify genuine campaign communications and avoid fraudulent activity.",
    points: [
      "Official Communication: Campaign announcements, updates and winner notifications should be verified through the official Helping Hands Company communication channels.",
      "No Payment Requests: Participants will never be required to pay an entry fee, prize-release charge, administrative fee, tax advance, delivery fee or processing fee to claim a campaign prize.",
      "Confidential Information: Never disclose banking passwords, PINs, one-time passwords, card security codes or account login credentials to anyone claiming to represent the campaign.",
      "Winner Verification: Any request to verify a potential winning entry should be made through the official campaign contact details published on the website.",
      "Fraudulent Messages: Ignore suspicious messages requesting money, sensitive personal information or urgent financial transfers in exchange for a promised prize.",
      "Impersonation: Helping Hands Company does not authorise individuals or unofficial social media accounts to collect payments or personal financial credentials on its behalf.",
      "Reporting Suspicious Activity: Participants are encouraged to report suspicious communications to the campaign team using the official contact email.",
      "Platform Independence: Unless expressly stated, the campaign is independently organised and is not sponsored, administered or endorsed by Facebook, Instagram, Meta, X or other social media platforms.",
      "Participant Responsibility: Always check the website domain and verify campaign announcements before responding to requests involving personal information."
    ],
  },
]

interface GovernanceAndContactSectionProps {
  onOpenInfo: (key: InfoModalKey) => void
}

export function GovernanceAndContactSection({
  onOpenInfo,
}: GovernanceAndContactSectionProps) {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus("submitting")
    setErrorMessage("")

    try {
      const response = await fetch("/api/sendMail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          topic: "Christmas giveaway information",
        }),
      })
      const result: unknown = await response.json()

      if (!response.ok) {
        const message =
          typeof result === "object" &&
          result !== null &&
          "message" in result &&
          typeof result.message === "string"
            ? result.message
            : "Unable to send your enquiry. Please try again."
        throw new Error(message)
      }

      setForm({ name: "", email: "", message: "" })
      setStatus("success")
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to send your enquiry. Please try again."
      )
      setStatus("error")
    }
  }

  const handleField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    if (status === "error" || status === "success") {
      setStatus("idle")
      setErrorMessage("")
    }
  }

  return (
    <>
      {/* Campaign Governance & Transparency */}
      <section
        id="governance"
        aria-labelledby="governance-heading"
        className="border-t border-[#e5dfd2] bg-[#f5f2eb] py-16 sm:py-22"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <RevealFromBottom distance={32} className="lg:col-span-5">
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#B66D50] uppercase">
                Transparency, Trust & Accountability
              </p>

              <h2
                id="governance-heading"
                className="font-display mt-3 text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.12] font-extrabold tracking-[-0.035em] text-balance text-[#1A3150]"
              >
                Your participation deserves{" "}
                <span className="text-[#8a7040]">
                  clarity and confidence.
                </span>
              </h2>

              <p className="mt-4 text-[15px] leading-[1.8] text-[#4a5a6f]">
                At Helping Hands Company, transparency and responsible
                campaign administration are central to our community
                initiatives. We believe every participant should understand
                how to enter, what to expect and how their information
                is handled.
              </p>

              <p className="mt-4 text-[15px] leading-[1.8] text-[#4a5a6f]">
                Our campaign policies outline the participation requirements,
                eligibility conditions, winner selection procedures,
                privacy commitments and safeguards established to protect
                everyone involved.
              </p>

              <div className="mt-7 flex items-center gap-3">
                <ShieldCheck className="h-8 w-8 text-[#B66D50]" />

                <div>
                  <p className="text-sm font-bold text-[#1A3150]">
                    Responsible Campaign Administration
                  </p>
                  <p className="mt-0.5 text-xs text-[#627285]">
                    Clear rules. Responsible handling. Fair participation.
                  </p>
                </div>
              </div>
            </RevealFromBottom>

            <RevealFromBottom
              distance={34}
              delay={0.08}
              className="lg:col-span-7"
            >
              <div className="rounded-xl border border-[#e5dfd2] bg-[#FEFDFA] p-6 sm:p-8">
                <div className="mb-4">
                  <p className="text-xs font-bold tracking-[0.14em] text-[#B66D50] uppercase">
                    Campaign Policies
                  </p>

                  <p className="mt-1 text-sm text-[#627285]">
                    Review the following policies before participating.
                  </p>
                </div>

                <Accordion type="multiple" defaultValue={["terms"]}>
                  {GOVERNANCE_POLICIES.map((policy) => (
                    <AccordionItem
                      key={policy.id}
                      value={policy.id}
                      className="border-[#e5dfd2] py-1"
                    >
                      <AccordionTrigger className="font-display cursor-pointer py-4 text-base font-bold text-[#1A3150] hover:no-underline">
                        <div>
                          <span>{policy.title}</span>

                          <p className="mt-1 font-sans text-xs font-normal text-[#627285]">
                            {policy.summary}
                          </p>
                        </div>
                      </AccordionTrigger>

                      <AccordionContent className="pt-1 pb-4 text-sm text-[#4a5a6f]">
                        <ul className="space-y-3 leading-[1.7]">
                          {policy.points.map((point, index) => (
                            <li
                              key={`${policy.id}-${index}`}
                              className="flex items-start gap-2.5"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B66D50]" />

                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>

                <div className="mt-5 border-t border-[#e5dfd2] pt-5">
                  <p className="text-xs leading-relaxed text-[#627285]">
                    By participating in this campaign, you acknowledge
                    that you have had the opportunity to review the
                    applicable campaign policies and participation
                    requirements.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-4">
                    <button
                      type="button"
                      onClick={() => onOpenInfo("terms")}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#B66D50] hover:text-[#8a7040]"
                    >
                      Terms & Conditions
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenInfo("privacy")}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#B66D50] hover:text-[#8a7040]"
                    >
                      Privacy Notice
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </RevealFromBottom>
          </div>
        </div>
      </section>

      {/* Official Contact Section */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="bg-[#1A3150] py-16 text-[#FFFEFA] sm:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <RevealFromBottom distance={30}>
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-bold tracking-[0.2em] text-[#C6B993] uppercase">
                  We &apos; re Here to Help
                </p>

                <h2
                  id="contact-heading"
                  className="font-display mt-3 text-[clamp(1.85rem,3vw,2.5rem)] leading-[1.12] font-extrabold tracking-[-0.035em] text-balance text-[#FFFEFA]"
                >
                  Need assistance with the{" "}
                  <span className="text-[#C6B993]">
                    Christmas Giveaway?
                  </span>
                </h2>

                <p className="mt-4 max-w-xl text-[15px] leading-[1.8] text-[#FFFEFA]/85">
                  Our campaign support team is available to assist
                  with participation enquiries, eligibility requirements,
                  entry confirmation and general campaign information.
                </p>

                <p className="mt-4 max-w-xl text-[15px] leading-[1.8] text-[#FFFEFA]/85">
                  For accurate information and assistance, please
                  contact us through our published communication
                  channel.
                </p>
              </div>

              <div className="rounded-xl border border-[#C6B993]/35 bg-[#162842] p-6 lg:col-span-5">
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#C6B993]"
                      aria-hidden="true"
                    />

                    <div>
                      <p className="text-xs font-bold tracking-[0.14em] text-[#DBCEAC] uppercase">
                        Official Campaign Enquiries
                      </p>

                      <a
                        href={`mailto:${CAMPAIGN_ORG.email}`}
                        className="mt-1 block break-all font-semibold text-[#FFFEFA] underline decoration-[#C6B993]/50 underline-offset-4 hover:text-[#C6B993]"
                      >
                        {CAMPAIGN_ORG.email}
                      </a>
                    </div>
                  </div>

                  <Separator className="bg-[#FFFEFA]/15" />

                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#C6B993]"
                      aria-hidden="true"
                    />

                    <div>
                      <p className="text-xs font-bold tracking-[0.14em] text-[#DBCEAC] uppercase">
                        Organising Organisation
                      </p>

                      <p className="mt-1 font-semibold text-[#FFFEFA]/90">
                        {CAMPAIGN_ORG.name} — {CAMPAIGN_ORG.branch}
                      </p>

                      <p className="mt-1 text-xs leading-relaxed text-[#FFFEFA]/60">
                        Official campaign correspondence and enquiries.
                      </p>
                    </div>
                  </div>

                  {/* <Separator className="bg-[#FFFEFA]/15" /> */}
{/* 
                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#C6B993]"
                      aria-hidden="true"
                    />

                    <div>
                      <p className="text-xs font-bold tracking-[0.14em] text-[#DBCEAC] uppercase">
                        Participant Protection
                      </p>

                      <p className="text-xs leading-relaxed text-[#DBCEAC]">
                        Participation is free. Never pay anyone
                        to register, verify an entry or claim
                        a campaign prize. Report suspicious
                        communications through our official
                        contact email.
                      </p>
                    </div>
                  </div> */}

                  <Separator className="bg-[#FFFEFA]/15" />

                  <Link
                    href={`mailto:${CAMPAIGN_ORG.email}?subject=${encodeURIComponent("Christmas Giveaway 2026 Enquiry")}`}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded bg-[#C6B993] px-5 text-xs font-bold text-[#162842] transition-colors hover:bg-[#DBCEAC]"
                  >
                    Contact Campaign Support
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-4 border-t border-[#FFFEFA]/15 pt-5"
                  >
                    <p className="text-xs leading-relaxed text-[#FFFEFA]/75">
                      Or send us a campaign enquiry. Please do not include
                      passwords, bank details or other sensitive information.
                    </p>

                    <div>
                      <label
                        htmlFor="campaign-contact-name"
                        className="block text-xs font-semibold text-[#DBCEAC]"
                      >
                        Your name
                      </label>
                      <input
                        id="campaign-contact-name"
                        name="name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={100}
                        autoComplete="name"
                        value={form.name}
                        onChange={(event) =>
                          handleField("name", event.target.value)
                        }
                        className="mt-1 block w-full rounded border border-[#FFFEFA]/25 bg-[#1A3150] px-3 py-2.5 text-sm text-[#FFFEFA] outline-none focus:border-[#C6B993]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="campaign-contact-email"
                        className="block text-xs font-semibold text-[#DBCEAC]"
                      >
                        Email address
                      </label>
                      <input
                        id="campaign-contact-email"
                        name="email"
                        type="email"
                        required
                        maxLength={254}
                        autoComplete="email"
                        value={form.email}
                        onChange={(event) =>
                          handleField("email", event.target.value)
                        }
                        className="mt-1 block w-full rounded border border-[#FFFEFA]/25 bg-[#1A3150] px-3 py-2.5 text-sm text-[#FFFEFA] outline-none focus:border-[#C6B993]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="campaign-contact-message"
                        className="block text-xs font-semibold text-[#DBCEAC]"
                      >
                        Your message
                      </label>
                      <textarea
                        id="campaign-contact-message"
                        name="message"
                        required
                        minLength={10}
                        maxLength={3000}
                        rows={4}
                        value={form.message}
                        onChange={(event) =>
                          handleField("message", event.target.value)
                        }
                        className="mt-1 block w-full resize-y rounded border border-[#FFFEFA]/25 bg-[#1A3150] px-3 py-2.5 text-sm text-[#FFFEFA] outline-none focus:border-[#C6B993]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex h-11 w-full items-center justify-center rounded border border-[#C6B993] px-5 text-xs font-bold text-[#FFFEFA] transition-colors hover:bg-[#C6B993]/15 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {status === "submitting"
                        ? "Sending enquiry…"
                        : "Send campaign enquiry"}
                    </button>

                    {status === "success" && (
                      <p role="status" className="text-sm text-[#DBCEAC]">
                        Thank you. Your enquiry has been sent to our team.
                      </p>
                    )}
                    {status === "error" && (
                      <p role="alert" className="text-sm text-[#FFB4A3]">
                        {errorMessage}
                      </p>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </RevealFromBottom>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#FFFEFA]/15 bg-[#162842] text-[#dce3eb]">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="font-display text-base font-extrabold text-[#FFFEFA]">
                {CAMPAIGN_ORG.name}
              </p>

              <p className="mt-1 text-xs text-[#DBCEAC]">
                {CAMPAIGN_ORG.branch} · {CAMPAIGN_ORG.theme}
              </p>
            </div>

            <a
              href="#top"
              onClick={scrollToTop}
              className="inline-flex min-h-[40px] items-center text-xs font-bold tracking-[0.16em] text-[#C6B993] uppercase transition-colors hover:text-[#FFFEFA]"
            >
              Back to top ↑
            </a>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-[#FFFEFA]/15 pt-6 text-xs text-[#c0cad5] md:flex-row md:items-center">
            <span>
              © {new Date().getFullYear()} {CAMPAIGN_ORG.name}. All rights reserved.
            </span>

            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onOpenInfo("terms")}
                className="cursor-pointer transition-colors hover:text-[#C6B993]"
              >
                Terms & Conditions
              </button>

              <button
                type="button"
                onClick={() => onOpenInfo("privacy")}
                className="cursor-pointer transition-colors hover:text-[#C6B993]"
              >
                Privacy Policy
              </button>

              <Link
                href={`mailto:${CAMPAIGN_ORG.email}`}
                className="transition-colors hover:text-[#C6B993]"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
