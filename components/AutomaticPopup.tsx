"use client"

import { useEffect } from "react"
import Image from "next/image"
import { X, ImageIcon } from "lucide-react"

import { usePopupStore, type PopupId } from "@/store/usePopupStore"
import { useRouter } from "next/navigation"

// Inside your AutomaticPopup component:
interface AutomaticPopupProps {
  images?: {
    first?: string
    second?: string
    third?: string
  }
}

const POPUP_IMAGES = {
  first: {
    aspectRatio: "1169 / 1015",
  },
  second: {
    aspectRatio: "1280 / 712",
  },
  third: {
    aspectRatio: "1169 / 1015",
  },
} as const

const POPUP_TIMINGS: {
  id: PopupId
  delay: number
  autoClose?: number
}[] = [
  {
    id: "first",
    delay: 3000,
    autoClose: 3000,
  },
  {
    id: "second",
    delay: 7000,
  },
  {
    id: "third",
    delay: 30000,
  },
]

const POPUP_CONTENT: Record<PopupId, { alt: string; label: string }> = {
  first: {
    alt: "First community announcement",
    label: "Community Announcement",
  },
  second: {
    alt: "Second community announcement",
    label: "Community Support",
  },
  third: {
    alt: "Third community announcement",
    label: "Helping Hands Update",
  },
}

export default function AutomaticPopup({ images = {} }: AutomaticPopupProps) {
  const activePopup = usePopupStore((state) => state.activePopup)
  const router = useRouter()

  const showPopup = usePopupStore((state) => state.showPopup)

  const closePopup = usePopupStore((state) => state.closePopup)

  // Schedule all three popups from initial mount.
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []

    POPUP_TIMINGS.forEach(({ id, delay, autoClose }) => {
      const showTimer = setTimeout(() => {
        showPopup(id)

        // First popup automatically closes after 3 seconds.
        if (autoClose) {
          const closeTimer = setTimeout(() => {
            closePopup(id, false)
          }, autoClose)

          timers.push(closeTimer)
        }
      }, delay)

      timers.push(showTimer)
    })

    return () => {
      timers.forEach(clearTimeout)
    }
  }, [showPopup, closePopup])

  // Handle Escape and background scroll.
  useEffect(() => {
    if (!activePopup) return

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = "hidden"

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        // First popup can be manually dismissed too.
        closePopup(activePopup, true)
      }
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [activePopup, closePopup])

  if (!activePopup) return null

  const imageSrc = images[activePopup]
  const content = POPUP_CONTENT[activePopup]

  return (
    <div
      key={activePopup}
      className="fixed inset-0 z-[9999] flex animate-[popupFadeIn_0.35s_ease-out_both] flex-col items-center justify-start overflow-y-auto bg-[#15231d]/45 px-4 pt-[8vh] pb-8 backdrop-blur-md"
      onClick={() => closePopup(activePopup, true)}
    >
      {/* Image Container */}
      <div
        className="relative my-auto w-[80%] max-w-[720px] animate-[popupScaleIn_0.45s_ease-out_both] overflow-hidden bg-transparent"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className="relative w-full"
          style={{ aspectRatio: POPUP_IMAGES[activePopup].aspectRatio }}
        >
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={content.alt}
              fill
              priority
              sizes="80vw"
              className="object-contain"
            />
          ) : null}
        </div>
      </div>

      {/* Join Now Button */}
      <button
        type="button"
        onClick={() => router.push("/christmas-campaign")}
        className="mt-5 rounded-full bg-gradient-to-r from-[#29483c] via-[#3d6854] to-[#b49555] px-10 py-3 text-sm font-semibold tracking-wider text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
      >
        Join Now
      </button>

      {/* Close Button */}
      <button
        type="button"
        onClick={() => closePopup(activePopup, true)}
        aria-label="Close popup"
        className="mt-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#b49555]/70 text-[#b49555] transition-all duration-300 hover:bg-[#b49555] hover:text-white"
      >
        <X size={18} strokeWidth={1.5} />
      </button>
    </div>
  )
}
