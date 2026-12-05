import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { HeartHandshake } from "lucide-react"
import { CampaignAccent, CampaignTheme } from "../../types/ad-popup"

interface AdPopupImageProps {
  src: string
  alt: string
  theme?: CampaignTheme
  accent?: CampaignAccent
}

export function AdPopupImage({
  src,
  alt,
  theme = "light",
  accent = "navy",
}: AdPopupImageProps) {
  const [hasError, setHasError] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const fallbackBg =
    theme === "dark"
      ? "bg-[#1d3354] text-[#DBCEAC]"
      : accent === "forest"
        ? "bg-[#29483c] text-[#FFFEFA]"
        : "bg-[#162842] text-[#FFFEFA]"

  return (
    <div className="relative aspect-[1280/1024] w-full overflow-hidden bg-[#162842]">
      {!hasError ? (
        <motion.div
          initial={
            prefersReducedMotion ? false : { scale: 1.02, opacity: 0.92 }
          }
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-full w-full"
        >
          {/* Layer 1: object-cover ambient fill */}
          <img
            src={src}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="absolute inset-0 h-full w-full scale-105 object-cover object-center opacity-35"
          />

          {/* Layer 2: object-contain uncropped campaign image */}
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="relative z-[1] h-full w-full object-contain object-center"
          />
        </motion.div>
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center ${fallbackBg}`}
          role="img"
          aria-label={alt}
        >
          <HeartHandshake className="h-8 w-8 opacity-80" aria-hidden="true" />
          <span className="text-xs font-medium opacity-80">Helping Hands</span>
        </div>
      )}
    </div>
  )
}
