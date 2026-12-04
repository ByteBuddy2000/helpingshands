// Footer.tsx
import Image from "next/image"
import Link from "next/link"
import { BRAND_CONTACT, InfoModalKey } from "../data/aboutData"
import { RevealFromBottom } from "./ScrollReveal"

interface FooterProps {
  onOpenInfo: (key: InfoModalKey) => void
}

export function Footer({ onOpenInfo }: FooterProps) {
  const scrollToTop = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="border-t border-[#C6B993]/25 bg-[#162842] text-[#dce3eb]">
      <RevealFromBottom
        distance={24}
        className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8"
      >
        {/* Main Mobile-First 12-Column Editorial Grid */}
        <div className="grid grid-cols-1 gap-10 pt-12 pb-10 sm:pt-14 sm:pb-12 md:grid-cols-12 md:gap-8 lg:gap-12 lg:pt-16 lg:pb-14">
          {/* Column 1: Brand Lockup & Mission Statement */}
          <div className="md:col-span-12 lg:col-span-5">
            <Link
              href="#top"
              onClick={scrollToTop}
              aria-label="Helping Hands Company — Back to top"
              className="inline-flex items-center rounded-lg bg-[#FFFEFA] px-3.5 py-2 shadow-sm ring-1 ring-[#FFFEFA]/15 transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DBCEAC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#162842] motion-reduce:transition-none"
            >
              <Image
                src="/resources/helping-hand-logo.png"
                width={100}
                height={100}
                alt="Helping Hands Company — Together, We Make a Difference"
                className="w-fit object-contain object-left sm:h-[56px]"
              />
            </Link>

            <p className="mt-5 max-w-md text-[15px] leading-[1.7] text-[#dce3eb]">
              {BRAND_CONTACT.footerTagline}
            </p>
          </div>

          {/* Column 2: Direct Correspondence */}
          <div className="md:col-span-6 lg:col-span-4">
            <h2 className="text-xs font-semibold tracking-[0.06em] text-[#C6B993]">
              Get in touch
            </h2>

            <div className="mt-3 flex flex-col items-start gap-1">
              <Link
                href={`mailto:${BRAND_CONTACT.email}`}
                className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-md py-1.5 text-[15px] font-medium text-[#FFFEFA] transition-colors duration-150 hover:text-[#DBCEAC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DBCEAC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#162842]"
              >
                <svg
                  className="h-4 w-4 shrink-0 text-[#C6B993] transition-colors group-hover:text-[#DBCEAC]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span className="break-all underline decoration-[#C6B993]/40 underline-offset-4 transition-colors group-hover:decoration-[#DBCEAC]">
                  {BRAND_CONTACT.email[1]}
                </span>
              </Link>

              {/* Optional phone contact — uncomment when active */}
              <Link
                href={`tel:${BRAND_CONTACT.phone.replace(/\s+/g, "")}`}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-md py-1.5 text-[15px] text-[#dce3eb] tabular-nums transition-colors duration-150 hover:text-[#FFFEFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DBCEAC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#162842]"
              >
                <span>{BRAND_CONTACT.donation}</span>
              </Link>
             
            </div>
          </div>

          {/* Column 3: Resources, Legal & Return to Top */}
          <div className="flex flex-col justify-between gap-6 md:col-span-6 lg:col-span-3">
            <div>
              <h2 className="text-xs font-semibold tracking-[0.06em] text-[#C6B993]">
                Information
              </h2>

              <nav
                aria-label="Footer information"
                className="mt-3 flex flex-col items-start gap-0.5"
              >
                <button
                  type="button"
                  onClick={() => onOpenInfo("news")}
                  className="group inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md py-1.5 text-[15px] text-[#dce3eb] transition-colors duration-150 hover:text-[#FFFEFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DBCEAC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#162842]"
                >
                  <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-[#C6B993]">
                    News & Updates
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInfo("privacy")}
                  className="group inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md py-1.5 text-[15px] text-[#dce3eb] transition-colors duration-150 hover:text-[#FFFEFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DBCEAC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#162842]"
                >
                  <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-[#C6B993]">
                    Privacy Policy
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInfo("terms")}
                  className="group inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md py-1.5 text-[15px] text-[#dce3eb] transition-colors duration-150 hover:text-[#FFFEFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DBCEAC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#162842]"
                >
                  <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-[#C6B993]">
                    Terms of Use
                  </span>
                </button>
              </nav>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="hidden group  min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#FFFEFA]/15 bg-[#1d3354]/60 px-4 py-2.5 text-xs font-semibold tracking-wide text-[#DBCEAC] transition-colors duration-150 hover:border-[#C6B993]/50 hover:bg-[#1d3354] hover:text-[#FFFEFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DBCEAC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#162842] sm:w-auto sm:self-start"
            >
              <span>Back to top</span>
              <svg
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m18 15-6-6-6 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Bottom Legal & Disclaimer Colophon */}
        <div className="flex flex-col gap-4 border-t border-[#FFFEFA]/12 py-6 text-xs text-[#b4c0ce] md:flex-row md:items-center md:justify-between md:gap-8 sm:py-7">
          <p className="text-center shrink-0 font-medium text-[#dce3eb] tabular-nums">
            © {new Date().getFullYear()} {BRAND_CONTACT.organisation}
          </p>

          {/* <p className="max-w-2xl leading-relaxed text-[#b4c0ce] md:text-right">
            {BRAND_CONTACT.disclaimer}
          </p> */}
        </div>
      </RevealFromBottom>
    </footer>
  )
}
