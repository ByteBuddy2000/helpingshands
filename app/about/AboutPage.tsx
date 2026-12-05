"use client"
import { useState } from "react"
import {
  Accessibility,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ABOUT_DEMO_STORY,
  ABOUT_PRINCIPLES,
  DEMO_ORG,
  PRIZE_COLLECTION_OFFICES,
} from "../../data/christmasDemoData"
// import { ResilientImage } from '';
// import { RevealFromBottom, StaggerGroup, StaggerItem } from '../ScrollReveal';
import { ResilientImage } from "@/components/ResilientImage"
import {
  RevealFromBottom,
  ScrollProgressBar,
  StaggerGroup,
  StaggerItem,
} from "@/components/ScrollReveal"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Footer } from "@/components/Footer"
import { BranchInfoModal } from "@/components/BranchInfoModal"
import type { InfoModalKey } from "@/data/aboutData"
import FAQ from "@/components/Faq"
import { Navbar } from "@/components/Navbar"

export default function AboutPage() {
  const [activeInfoKey, setActiveInfoKey] = useState<InfoModalKey | null>(null)

  const scrollToOffices = () => {
    const el = document.querySelector("#prize-offices")
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }

  const router = useRouter()

  return (
    <>
      <ScrollProgressBar />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-[#162842] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#FFFEFA]"
      >
        Skip to main content
      </a>

      <Navbar
        onOpenInfo={(key) => setActiveInfoKey(key)}
        onContactClick={() => router.push("/#contact-cta")}
      />
      {/* About Us Hero */}
      <section
        aria-labelledby="about-page-hero-heading"
        className="relative overflow-hidden bg-gradient-to-br from-[#162842] via-[#1A3150] to-[#213C5C] text-[#FFFEFA]"
      >
        <div
          className="hero-dot-pattern pointer-events-none absolute inset-0 opacity-55"
          aria-hidden="true"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute top-10 -left-44 h-[360px] w-[360px] rounded-full border border-[#DBCEAC]/15"
          aria-hidden="true"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute -right-52 -bottom-60 h-[500px] w-[500px] rounded-full border border-[#DBCEAC]/15"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <RevealFromBottom immediate distance={24} delay={0.02}>
              <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] text-[#C6B993] uppercase">
                <span className="h-px w-7 bg-[#C6B993]" aria-hidden="true" />
                <span>About {DEMO_ORG.name} </span>
              </div>
            </RevealFromBottom>

            <RevealFromBottom immediate distance={34} delay={0.08}>
              <h1
                id="about-page-hero-heading"
                className="font-display mt-5 text-[clamp(2.2rem,4vw,3.35rem)] leading-[1.08] font-extrabold tracking-[-0.04em] text-balance text-[#FFFEFA]"
              >
                People-Led Seasonal Care.{" "}
                <span className="text-[#C6B993]">
                  Built on Openness &amp; Trust.
                </span>
              </h1>
            </RevealFromBottom>

            <RevealFromBottom immediate distance={30} delay={0.14}>
              <p className="mt-6 max-w-2xl text-base leading-[1.75] text-[#FFFEFA]/88 sm:text-[17px]">
                Discover how Helping Hands brings people together through
                meaningful community events, transparent seasonal giving, and
                initiatives that make a positive difference. We are committed to
                creating welcoming experiences, supporting our communities, and
                ensuring every interaction is guided by care, fairness, and
                integrity.
              </p>
            </RevealFromBottom>

            <RevealFromBottom immediate distance={26} delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button
                  type="button"
                  onClick={scrollToOffices}
                  className="h-12 cursor-pointer gap-2.5 rounded bg-[#C6B993] px-6 text-sm font-bold text-[#162842] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#DBCEAC]"
                >
                  <span>Explore Prize</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.push("/christmas-campaign")}
                  className="h-12 cursor-pointer rounded border-[#C6B993]/50 bg-[#162842]/50 px-6 text-sm font-semibold text-[#FFFEFA] hover:border-[#C6B993] hover:bg-[#162842] hover:text-[#FFFEFA]"
                >
                  Christmas Giveaway 2026
                </Button>
              </div>
            </RevealFromBottom>
          </div>
        </div>
      </section>

      {/* About Us Write-Up with Image */}
      <section
        id="about-story"
        aria-labelledby="about-story-heading"
        className="bg-[#FFFEFA] py-16 sm:py-22 lg:py-26"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <RevealFromBottom distance={42} className="lg:col-span-5">
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="h-full overflow-hidden rounded-xl border border-[#e5dfd2] bg-[#f5f2eb] shadow-sm"
              >
                <ResilientImage
                  src={DEMO_ORG.aboutStoryImage}
                  alt={DEMO_ORG.aboutStoryImageAlt}
                  fallbackTitle="Community Giving Foundation — UK"
                  className="h-full min-h-[300px] w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                />
              </motion.div>
            </RevealFromBottom>

            <div className="flex flex-col justify-center lg:col-span-7">
              <RevealFromBottom distance={28} delay={0.04}>
                <p className="text-[11px] font-bold tracking-[0.2em] text-[#B66D50] uppercase">
                  {ABOUT_DEMO_STORY.kicker}
                </p>
                <h2
                  id="about-story-heading"
                  className="font-display mt-3 text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.12] font-extrabold tracking-[-0.035em] text-balance text-[#1A3150]"
                >
                  {ABOUT_DEMO_STORY.headline}{" "}
                  <span className="text-[#8a7040]">
                    {ABOUT_DEMO_STORY.headlineAccent}
                  </span>
                </h2>
              </RevealFromBottom>

              <RevealFromBottom distance={30} delay={0.1}>
                <div className="mt-6 space-y-4 text-[15px] leading-[1.8] text-[#4a5a6f] sm:text-base">
                  {ABOUT_DEMO_STORY.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </RevealFromBottom>

              <RevealFromBottom distance={24} delay={0.16}>
                <div className="mt-7 flex items-center gap-2.5 border-t border-[#e5dfd2] pt-5 text-xs font-semibold text-[#627285]">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-[#B66D50]"
                    aria-hidden="true"
                  />
                  <span>{ABOUT_DEMO_STORY.directorNote}</span>
                </div>
              </RevealFromBottom>
            </div>
          </div>

          {/* 4 Guiding Principles */}
          <StaggerGroup className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_PRINCIPLES.map((principle) => (
              <StaggerItem key={principle.number} className="flex">
                <article className="flex w-full flex-col justify-between rounded-lg border border-[#e5dfd2] bg-[#FEFDFA] p-6">
                  <div>
                    <span className="font-display text-xs font-extrabold tracking-[0.14em] text-[#8a7040] tabular-nums">
                      {principle.number}
                    </span>
                    <h3 className="font-display mt-3 text-lg font-extrabold tracking-[-0.02em] text-[#1A3150]">
                      {principle.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.7] text-[#4a5a6f]">
                      {principle.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Two Offices to Receive the Prize — Image + Text-Content Section */}
      <section
        id="prize-offices"
        aria-labelledby="prize-offices-heading"
        className="border-y border-[#e5dfd2] bg-[#f5f2eb] py-16 sm:py-22 lg:py-26"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <RevealFromBottom distance={32}>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-[11px] font-bold tracking-[0.2em] text-[#B66D50] uppercase">
                  Prize Collection · Personal Assistance
                </p>

                <h2
                  id="prize-offices-heading"
                  className="font-display mt-3 text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.12] font-extrabold tracking-[-0.035em] text-balance text-[#1A3150]"
                >
                  Convenient prize collection{" "}
                  <span className="text-[#8a7040]">with a personal touch.</span>
                </h2>
              </div>

              {/* <p className="max-w-md text-sm leading-[1.75] text-[#4a5a6f]">
                Selected recipients can arrange an appointment for in-person
                prize collection at an available UK reception office. Alternative
                collection arrangements may also be available, subject to
                verification and the terms of the giveaway. No prize-claiming
                fees are required.
              </p> */}
            </div>
          </RevealFromBottom>

          {/* Alternating Image + Text Content Blocks for the Two Offices */}
          <div className="mt-12 space-y-10">
            {PRIZE_COLLECTION_OFFICES.map((office, index) => {
              const isReversed = index % 2 === 1
              return (
                <RevealFromBottom
                  key={office.id}
                  distance={38}
                  delay={index * 0.06}
                >
                  <Card className="overflow-hidden rounded-xl border border-[#e5dfd2] bg-[#FEFDFA] p-0 shadow-sm ring-0">
                    <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                      {/* Office Image */}
                      <div
                        className={`relative bg-[#162842] lg:col-span-6 ${
                          isReversed ? "lg:order-2" : "lg:order-1"
                        }`}
                      >
                        <ResilientImage
                          src={office.imageSrc}
                          alt={office.imageAlt}
                          fallbackTitle={office.name}
                          className="aspect-[16/9] h-full w-full object-cover object-center lg:min-h-[420px]"
                        />
                      </div>

                      {/* Office Text Content */}
                      <div
                        className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10 ${
                          isReversed ? "lg:order-1" : "lg:order-2"
                        }`}
                      >
                        <div>
                          <CardHeader className="p-0">
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-[11px] font-bold tracking-[0.18em] text-[#B66D50] uppercase">
                                {office.officeLabel}
                              </span>
                              <Building2
                                className="h-5 w-5 shrink-0 text-[#8a7040]"
                                aria-hidden="true"
                              />
                            </div>
                            <CardTitle className="font-display mt-2 text-2xl font-extrabold tracking-[-0.025em] text-[#1A3150]">
                              {office.name}
                            </CardTitle>
                          </CardHeader>

                          <CardContent className="mt-4 p-0">
                            <p className="text-[15px] leading-[1.75] text-[#4a5a6f]">
                              {office.summary}
                            </p>

                            {/* Verified Demo Address, Hours & Accessibility */}
                            <div className="mt-5 space-y-2.5 rounded-lg border border-[#e5dfd2] bg-[#f5f2eb] p-4 text-sm text-[#1A3150]">
                              <div className="flex items-start gap-2.5">
                                <MapPin
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B66D50]"
                                  aria-hidden="true"
                                />
                                <span className="font-semibold">
                                  {office.address}
                                </span>
                              </div>
                              <div className="flex items-start gap-2.5">
                                <Clock3
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B66D50]"
                                  aria-hidden="true"
                                />
                                <span>{office.hours}</span>
                              </div>
                              <div className="flex items-start gap-2.5">
                                <Mail
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B66D50]"
                                  aria-hidden="true"
                                />
                                <Link
                                  href={`mailto:${office.email}`}
                                  className="underline decoration-[#C6B993] underline-offset-4 hover:text-[#213C5C]"
                                >
                                  {office.email}
                                </Link>
                              </div>
                              <div className="hidden items-start gap-2.5">
                                <Accessibility
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B66D50]"
                                  aria-hidden="true"
                                />
                                <span className="text-xs leading-relaxed text-[#4a5a6f]">
                                  {office.accessibility}
                                </span>
                              </div>
                            </div>

                            {/* How Prize Collection Works at This Office */}
                            <div className="mt-5">
                              <p className="text-xs font-bold tracking-[0.14em] text-[#1A3150] uppercase">
                                How to Receive Your Prize Here
                              </p>
                              <ul className="mt-3 space-y-2 text-sm leading-[1.65] text-[#4a5a6f]">
                                {office.handoverDetails.map((detail) => (
                                  <li
                                    key={detail}
                                    className="flex items-start gap-2.5"
                                  >
                                    <CheckCircle2
                                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B66D50]"
                                      aria-hidden="true"
                                    />
                                    <span>{detail}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </CardContent>
                        </div>
                      </div>
                    </div>
                  </Card>
                </RevealFromBottom>
              )
            })}
          </div>
        </div>
      </section>

      {/* Bottom Conversion Callout back to Giveaway 2026 */}
      {/* <section className="bg-[#1A3150] py-16 text-[#FFFEFA] sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <RevealFromBottom distance={30}>
            <div className="flex flex-col items-start justify-between gap-8 rounded-xl border border-[#C6B993]/30 bg-[#162842] p-8 sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C6B993]">
                  Christmas Giveaway 2026
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#FFFEFA] sm:text-3xl">
                  Ready to explore the 2026 entry workflow?
                </h2>
                <p className="mt-3 text-sm leading-[1.75] text-[#FFFEFA]/85">
                  Return to the Christmas Giveaway 2026 page to browse the five illustrative prize
                  tiers, explore the seasonal community events carousel, or test the browser-only
                  simulated entry form.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Button
                  type="button"
                  onClick={() => router.push('/#enter')}
                  className="h-12 cursor-pointer gap-2.5 rounded bg-[#C6B993] px-6 text-sm font-bold text-[#162842] hover:bg-[#DBCEAC]"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.push('/christmas-campaign')}
                  className="h-12 cursor-pointer rounded border-[#C6B993]/50 bg-transparent px-6 text-sm font-semibold text-[#FFFEFA] hover:border-[#C6B993] hover:bg-[#213C5C] hover:text-[#FFFEFA]"
                >
                  View Full Giveaway
                </Button>
              </div>
            </div>
          </RevealFromBottom>
        </div>
      </section> */}
      <FAQ />

      <Footer onOpenInfo={(key) => setActiveInfoKey(key)} />

      <BranchInfoModal
        activeKey={activeInfoKey}
        onClose={() => setActiveInfoKey(null)}
        onProceedToEnquiry={() =>
          router.push("/christmas-campaign#contact-cta")
        }
      />
    </>
  )
}
