"use client"

import { useEffect } from "react"
import Image from "next/image"
import { X, ImageIcon } from "lucide-react"

import { usePopupStore, type PopupId } from "@/store/usePopupStore"

interface AutomaticPopupProps {
  images?: {
    first?: string
    second?: string
    third?: string
  }
}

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

const POPUP_CONTENT: Record<
  PopupId,
  { alt: string; label: string }
> = {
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

export default function AutomaticPopup({
  images = {},
}: AutomaticPopupProps) {
  const activePopup = usePopupStore(
    (state) => state.activePopup
  )

  const showPopup = usePopupStore(
    (state) => state.showPopup
  )

  const closePopup = usePopupStore(
    (state) => state.closePopup
  )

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
      className="
  fixed inset-0 z-[9999]
  flex flex-col items-center justify-start
  overflow-y-auto
  bg-[#15231d]/45
  px-4 pt-[8vh] pb-8
  backdrop-blur-md
  animate-[popupFadeIn_0.35s_ease-out_both]
"
      onClick={() => closePopup(activePopup, true)}
    >
      {/* Image Container */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={content.label}
        className="
  relative
  w-[80%] max-w-[720px]
  overflow-hidden
  rounded-xl
  bg-[#f1eee5]
  shadow-[0_25px_80px_rgba(0,0,0,0.25)]
  animate-[popupScaleIn_0.45s_ease-out_both]
"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative aspect-[4/3] w-full sm:aspect-[16/10]">

          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={content.alt}
              fill
              priority
              sizes="80vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-[#29483c]">
              <div className="grid h-20 w-20 place-items-center rounded-full border border-[#29483c]/20">
                <ImageIcon size={35} strokeWidth={1.2} />
              </div>

              <p className="text-sm font-semibold">
                {content.label}
              </p>

              <p className="text-xs text-[#718078]">
                Image placeholder
              </p>
            </div>
          )}

        </div>
      </div>

      {/* Circular Close Button */}
      <button
        type="button"
        onClick={() => closePopup(activePopup, true)}
        aria-label="Close popup"
        className="
          my-5 grid h-11 w-11 shrink-0
          place-items-center rounded-full
          border border-white/70
          bg-transparent text-white
          transition-all duration-300
          hover:rotate-90 hover:bg-white
          hover:text-[#29483c]
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-white
        "
      >
        <X size={19} strokeWidth={1.4} />
      </button>
    </div>
  )
}