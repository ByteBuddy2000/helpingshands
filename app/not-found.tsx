import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ArrowRight, Home, Search } from "lucide-react"

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FFFEFA] px-5 py-16">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#DBCEAC]/20 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#162842]/5 blur-3xl"
      />

      <section className="relative mx-auto w-full max-w-xl text-center">
        {/* Error illustration */}
        <div className="mt-4">
          <Image
            src="/wind-field-404-error.gif"
            alt="404 - Page Not Found"
            width={150}
            height={150}
            unoptimized
            priority
            className="mx-auto h-auto w-[150px] sm:w-[180px]"
          />

          <p className="mt-5 text-xs font-bold tracking-[0.25em] text-[#B66D50] uppercase">
            Page Not Found
          </p>

          <h1 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[#162842] sm:text-4xl">
            Oops! This page seems to have wandered off.
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#64748B] sm:text-base">
            The page you are looking for may have been moved, removed, or is
            temporarily unavailable. Let’s help you find your way{" "}
            <Link
              href="/"
              className="text-underline decoration-[#C6B993] underline-offset-4 transition-colors hover:text-[#162842]"
            >
              back to the homepage
            </Link>
            .
          </p>
        </div>

        {/* Actions */}
        <div className="mt-9 hidden flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#162842] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#162842]/10 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#203E5D] focus-visible:ring-2 focus-visible:ring-[#C6B993] focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <Home className="h-4 w-4" />
            Back to Homepage
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/#contact"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#E5DFD2] bg-white px-6 py-3 text-sm font-semibold text-[#162842] transition-all duration-200 hover:border-[#C6B993] hover:bg-[#F8F6F0] focus-visible:ring-2 focus-visible:ring-[#C6B993] focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <Search className="h-4 w-4" />
            Get in Touch
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-16 border-t border-[#EAE5DA] pt-6">
          <p className="text-xs leading-6 text-[#94A3B8]">
            Lost your way? There is always a way forward.
          </p>

          <Link
            href="/"
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8a7040] transition-colors hover:text-[#162842]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Helping Hands
          </Link>
        </div>
      </section>
    </main>
  )
}
