"use client"

import { useEffect } from "react"
import Image from "next/image"
import { X } from "lucide-react"
import { useRouter } from "next/navigation"

import { usePopupStore, type PopupId } from "@/store/usePopupStore"

interface AutomaticPopupProps {
  id: PopupId
  delay: number
  autoClose?: number
  image: string
  buttonLabel?: string
  buttonDestination?: string
}

const POPUP_IMAGES = {
  first: { aspectRatio: "1169 / 1015" },
  second: { aspectRatio: "1280 / 712" },
} as const

const POPUP_CONTENT: Record<PopupId, { alt: string }> = {
  first: { alt: "First community announcement" },
  second: { alt: "Second community announcement" },
}

interface PopupDialogProps {
  id: PopupId
  image: string
  buttonLabel: string
  buttonDestination: string
  onClose: () => void
}

function PopupDialog({
  id,
  image,
  buttonLabel,
  buttonDestination,
  onClose,
}: PopupDialogProps) {
  const router = useRouter()

  useEffect(() => {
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
  }, [])

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-start overflow-y-auto bg-black/35 px-4 pt-[8vh] pb-8 animate-[popupFadeIn_0.35s_ease-out_both]">
      {/* Image */}
      <div className="relative my-auto w-[80%] max-w-[720px] overflow-hidden animate-[popupScaleIn_0.45s_ease-out_both]">
        <div
          className="relative w-full rounded-xl bg-[#172B45] p-4 shadow-lg"
          style={{
            aspectRatio: POPUP_IMAGES[id].aspectRatio,
          }}
        >
          <Image
            src={image}
            alt={POPUP_CONTENT[id].alt}
            fill
            priority
            sizes="80vw"
            className="object-contain"
          />
        </div>
      </div>

      {/* Action Button */}
      <button
        type="button"
        onClick={() => router.push(buttonDestination)}
        className="mt-5 rounded-full bg-linear-to-br from-[#172B45] via-[#203E5D] to-[#315675] px-10 py-3 text-sm font-semibold tracking-wider text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
      >
        {buttonLabel}
      </button>

      {/* Close Button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close popup"
        className="mt-4 flex h-9 w-9 items-center justify-center rounded-full border border-white text-white transition-all duration-300 hover:bg-transparent hover:text-white hover:border-2"
      >
        <X size={18} strokeWidth={1.5} />
      </button>
    </div>
  )
}

export default function AutomaticPopup({
  id,
  delay,
  autoClose,
  image,
  buttonLabel = "Join Now",
  buttonDestination = "/christmas-campaign",
}: AutomaticPopupProps) {
  const activePopup = usePopupStore((state) => state.activePopup)
  const showPopup = usePopupStore((state) => state.showPopup)
  const closePopup = usePopupStore((state) => state.closePopup)

  useEffect(() => {
    const showTimer = setTimeout(() => {
      showPopup(id)
    }, delay)

    return () => clearTimeout(showTimer)
  }, [delay, id, showPopup])

  useEffect(() => {
    if (activePopup !== id || autoClose === undefined) return

    const closeTimer = setTimeout(() => closePopup(id, false), autoClose)
    return () => clearTimeout(closeTimer)
  }, [activePopup, autoClose, closePopup, id])

  if (activePopup !== id) return null

  return (
    <PopupDialog
      key={id}
      id={id}
      image={image}
      buttonLabel={buttonLabel}
      buttonDestination={buttonDestination}
      onClose={() => closePopup(id, true)}
    />
  )
}