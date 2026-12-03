"use client"

import { useEffect } from "react"
import Image from "next/image"
import { X } from "lucide-react"
import { useRouter } from "next/navigation"

import { usePopupStore, type PopupId } from "@/store/usePopupStore"

interface AutomaticPopupProps {
  images?: {
    first?: string
    second?: string
    third?: string
  }
  openPopup?: boolean
  onPopupClose?: () => void
  buttonLabel?: string
  buttonDestination?: string
}

const POPUP_IMAGES = {
  first: { aspectRatio: "1169 / 1015" },
  second: { aspectRatio: "1280 / 712" },
  third: { aspectRatio: "1169 / 1015" },
} as const

const POPUP_TIMINGS: {
  id: PopupId
  delay: number
  autoClose?: number
}[] = [
  { id: "first", delay: 3000, autoClose: 3000 },
  { id: "second", delay: 7000 },
  { id: "third", delay: 30000 },
]

const POPUP_CONTENT: Record<PopupId, { alt: string }> = {
  first: { alt: "First community announcement" },
  second: { alt: "Second community announcement" },
  third: { alt: "Third community announcement" },
}

export default function AutomaticPopup({
  images = {},
  openPopup = false,
  onPopupClose,
  buttonLabel = "Join Now",
  buttonDestination = "/christmas-campaign",
}: AutomaticPopupProps) {
  const router = useRouter()

  const activePopup = usePopupStore((state) => state.activePopup)
  const showPopup = usePopupStore((state) => state.showPopup)
  const closePopup = usePopupStore((state) => state.closePopup)

  // Existing automatic popup schedule.
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []

    POPUP_TIMINGS.forEach(({ id, delay, autoClose }) => {
      const showTimer = setTimeout(() => {
        showPopup(id)

        if (autoClose) {
          const closeTimer = setTimeout(() => {
            closePopup(id, false)
          }, autoClose)

          timers.push(closeTimer)
        }
      }, delay)

      timers.push(showTimer)
    })

    return () => timers.forEach(clearTimeout)
  }, [showPopup, closePopup])

  // Open the existing first popup when requested externally.
  useEffect(() => {
    if (openPopup) {
      showPopup("first")
    }
  }, [openPopup, showPopup])

  // Lock background scrolling while modal is visible.
  useEffect(() => {
    if (!activePopup) return

    const previousOverflow = document.body.style.overflow
    const previousPaddingRight = document.body.style.paddingRight

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = "hidden"

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    return () => {
      document.body.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPaddingRight
    }
  }, [activePopup])

  if (!activePopup) return null

  const imageSrc = images[activePopup]
  const content = POPUP_CONTENT[activePopup]

  const handleClose = () => {
    closePopup(activePopup, true)
    onPopupClose?.()
  }

  return (
    <div
      key={activePopup}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-start overflow-y-auto bg-black/35 px-4 pt-[8vh] pb-8 animate-[popupFadeIn_0.35s_ease-out_both]"
    >
      {/* Image */}
      <div className="relative my-auto w-[80%] max-w-[720px] overflow-hidden animate-[popupScaleIn_0.45s_ease-out_both]">
        <div
          className="relative w-full"
          style={{
            aspectRatio: POPUP_IMAGES[activePopup].aspectRatio,
          }}
        >
          {imageSrc && (
            <Image
              src={imageSrc}
              alt={content.alt}
              fill
              priority
              sizes="80vw"
              className="object-contain"
            />
          )}
        </div>
      </div>

      {/* Action Button */}
      <button
        type="button"
        onClick={() => router.push(buttonDestination)}
        className="mt-5 rounded-full bg-gradient-to-r from-[#29483c] via-[#3d6854] to-[#b49555] px-10 py-3 text-sm font-semibold tracking-wider text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
      >
        {buttonLabel}
      </button>

      {/* Close Button */}
      <button
        type="button"
        onClick={handleClose}
        aria-label="Close popup"
        className="mt-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#b49555]/70 text-[#b49555] transition-all duration-300 hover:bg-[#b49555] hover:text-white"
      >
        <X size={18} strokeWidth={1.5} />
      </button>
    </div>
  )
}