
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Copy, Check, X } from "lucide-react"

interface PromoBannerProps {
  code?: string
  discount?: string
  destination?: string
  message?: string
}

export default function PromoBanner({
  code = "JOY40",
  discount = "40% off",
  destination = "/campaign",
  message = "Winter Sale",
}: PromoBannerProps) {
  const router = useRouter()
  const [visible, setVisible] = useState(true)
  const [copied, setCopied] = useState(false)

  const copyCode = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()

    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error("Unable to copy promo code:", error)
    }
  }

  return (
    <div
      className={`w-full overflow-hidden transition-all duration-300 ease-out ${
        visible
          ? "max-h-[80px] opacity-100"
          : "max-h-0 opacity-0"
      }`}
    >
      <div
        role="link"
        tabIndex={0}
        onClick={() => router.push(destination)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault()
            router.push(destination)
          }
        }}
        className="group relative cursor-pointer bg-background px-4 py-2.5"
      >
        {/* Animated gradient glow */}
        <div
          className="pointer-events-none absolute -top-0.5 left-1/2 z-10 h-3 w-[250px] -translate-x-1/2 rounded-[50%] opacity-35 blur-[8px] sm:w-[400px]"
          style={{
            background:
              "linear-gradient(90deg, transparent, #b49555, #29483c, #b49555, transparent)",
            backgroundSize: "200% 100%",
            animation:
              "promo-gradient 8s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite",
          }}
        />

        {/* Banner content */}
        <div className="mx-auto w-full max-w-[1280px] px-5 text-center sm:px-8 sm:pr-6">
          <span className="text-xs tracking-tight text-muted-foreground transition-all duration-200 group-hover:text-foreground group-hover:underline group-hover:decoration-muted-foreground/50 group-hover:underline-offset-4 sm:text-sm">
            🎁 {message} -{" "}
            <span className="font-medium text-foreground">
              {discount}
            </span>{" "}
            lifetime plans with{" "}

            {/* Promo code */}
            <button
              type="button"
              onClick={copyCode}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-border bg-muted/25 px-2 py-0.5 align-middle font-mono text-xs font-bold text-foreground transition-colors duration-150 hover:bg-muted/50"
              aria-label={`Copy promo code ${code}`}
            >
              <span className="uppercase">
                {copied ? "COPIED" : code}
              </span>

              {copied ? (
                <Check className="h-3 w-3 text-emerald-600" />
              ) : (
                <Copy className="h-3 w-3 text-muted-foreground" />
              )}
            </button>
          </span>
        </div>

        {/* Dismiss button */}
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            setVisible(false)
          }}
          aria-label="Dismiss banner"
          className="absolute right-4 top-1/2 hidden -translate-y-1/2 cursor-pointer rounded p-1 text-muted-foreground/50 transition-colors duration-150 hover:text-muted-foreground sm:block"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Gradient animation */}
      <style jsx>{`
        @keyframes promo-gradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </div>
  )
}
