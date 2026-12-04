import { useEffect, useId, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { resolveCampaignContent } from "../../lib/ad-popup-utils";
import { AdvertisementCampaign } from "../../types/ad-popup";
import { AdPopupActions } from "./AdPopupActions";
import { AdPopupImage } from "./AdPopupImage";

interface AdPopupProps {
  campaign: AdvertisementCampaign | null;
  isOpen: boolean;
  onDismiss: () => void;
  onCompleteAction: (href: string) => void;
  now?: Date;
  modalRedirectHref?: string;
}

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

export function AdPopup({
  campaign,
  isOpen,
  onDismiss,
  onCompleteAction,
  now,
  modalRedirectHref = campaign?.ctaLink ?? "/",
}: AdPopupProps) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!isOpen || !campaign) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, campaign]);

  useEffect(() => {
    if (!isOpen || !campaign) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onDismiss();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null);

      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, campaign, onDismiss]);

  const resolved = campaign
    ? resolveCampaignContent(campaign, now ?? new Date())
    : { ctaText: "" };

  const isDark = campaign?.theme === "dark";
  const isBottomSheet = campaign?.placement === "bottom";

  const surfaceClass = isDark
    ? "border-[#C6B993]/35 bg-[#162842]"
    : campaign?.accent === "forest"
      ? "border-[#29483c]/20 bg-[#FFFEFA]"
      : "border-[#162842]/15 bg-[#FFFEFA]";

  const handleModalRedirect = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    onCompleteAction(modalRedirectHref);
  };

  return (
    <AnimatePresence>
      {isOpen && campaign && (
        <motion.div
          key={`overlay-${campaign.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.2 }}
          onClick={onDismiss}
          className={`fixed inset-0 z-50 flex justify-center bg-black/50 p-3 sm:p-6 ${
            isBottomSheet ? "items-end sm:items-center" : "items-center"
          }`}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : isBottomSheet
                  ? { opacity: 0, y: 20, scale: 0.98 }
                  : { opacity: 0, scale: 0.96, y: 8 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 8 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.22,
              ease: [0.16, 1, 0.3, 1],
            }}
            onClick={handleModalRedirect}
            className={`relative flex w-full max-w-[min(760px,calc(78dvh*1.25))] max-h-[92dvh] cursor-pointer flex-col overflow-hidden rounded-2xl border shadow-2xl ${surfaceClass}`}
          >
            {/* Screen-reader accessible title & description without visual text overlay */}
            <h2 id={titleId} className="sr-only">
              {campaign.title}
            </h2>
            <p id={descriptionId} className="sr-only">
              {campaign.description}
            </p>

            {/* Circle X Close Button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDismiss();
              }}
              aria-label={`Close ${campaign.title} announcement`}
              className="absolute top-3 right-3 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#FFFEFA]/30 bg-[#162842]/85 text-[#FFFEFA] shadow-sm transition-colors duration-150 hover:bg-[#1d3354] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DBCEAC]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* 1280 x 1024 Image Frame */}
            <AdPopupImage
              src={campaign.image}
              alt={campaign.imageAlt}
              theme={campaign.theme}
              accent={campaign.accent}
            />

            {/* Action Buttons Beneath the Image */}
            <AdPopupActions
              campaign={campaign}
              ctaText={resolved.ctaText}
              primaryHref={modalRedirectHref}
              onPrimaryAction={onCompleteAction}
              onSecondaryAction={onCompleteAction}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
