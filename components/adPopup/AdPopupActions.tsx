import { ArrowRight } from "lucide-react";
import { isExternalHref } from "../../lib/ad-popup-utils";
import { AdvertisementCampaign } from "../../types/ad-popup";

interface AdPopupActionsProps {
  campaign: AdvertisementCampaign;
  ctaText: string;
  primaryHref?: string;
  onPrimaryAction: (href: string) => void;
  onSecondaryAction: (href: string) => void;
}

export function AdPopupActions({
  campaign,
  ctaText,
  primaryHref = "/giveaway",
  onPrimaryAction,
  onSecondaryAction,
}: AdPopupActionsProps) {
  const isDark = campaign.theme === "dark";
  const isForest = campaign.accent === "forest";

  const barClass = isDark
    ? "border-t border-[#FFFEFA]/12 bg-[#162842]"
    : isForest
      ? "border-t border-[#29483c]/15 bg-[#FFFEFA]"
      : "border-t border-[#162842]/12 bg-[#FFFEFA]";

  const primaryClass = isDark
    ? "bg-[#DBCEAC] text-[#162842] hover:bg-[#C6B993] focus-visible:ring-[#DBCEAC] focus-visible:ring-offset-[#162842]"
    : isForest
      ? "bg-[#29483c] text-[#FFFEFA] hover:bg-[#20392f] focus-visible:ring-[#29483c] focus-visible:ring-offset-[#FFFEFA]"
      : "bg-[#162842] text-[#FFFEFA] hover:bg-[#1f3759] focus-visible:ring-[#162842] focus-visible:ring-offset-[#FFFEFA]";

  const secondaryClass = isDark
    ? "border-[#FFFEFA]/25 text-[#FFFEFA] hover:border-[#DBCEAC]/65 hover:bg-[#FFFEFA]/8 focus-visible:ring-[#DBCEAC] focus-visible:ring-offset-[#162842]"
    : isForest
      ? "border-[#29483c]/25 text-[#29483c] hover:border-[#29483c]/50 hover:bg-[#29483c]/6 focus-visible:ring-[#29483c] focus-visible:ring-offset-[#FFFEFA]"
      : "border-[#162842]/20 text-[#162842] hover:border-[#162842]/45 hover:bg-[#162842]/5 focus-visible:ring-[#162842] focus-visible:ring-offset-[#FFFEFA]";

  const primaryExternal = isExternalHref(primaryHref);
  const secondaryExternal = campaign.secondaryLink
    ? isExternalHref(campaign.secondaryLink)
    : false;

  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-2.5 px-4 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:justify-between sm:px-6 sm:py-4 ${barClass}`}
    >
      {primaryExternal ? (
        <a
          href={primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            e.stopPropagation();
            onPrimaryAction(primaryHref);
          }}
          className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:flex-initial ${primaryClass}`}
        >
          <span>{ctaText}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      ) : (
        <a
          href={primaryHref}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onPrimaryAction(primaryHref);
          }}
          className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:flex-initial ${primaryClass}`}
        >
          <span>{ctaText}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      )}

      {campaign.secondaryText && campaign.secondaryLink && (
        <>
          {secondaryExternal ? (
            <a
              href={campaign.secondaryLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.stopPropagation();
                onSecondaryAction(campaign.secondaryLink!);
              }}
              className={`inline-flex min-h-[44px] flex-1 items-center justify-center whitespace-nowrap rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:flex-initial ${secondaryClass}`}
            >
              {campaign.secondaryText}
            </a>
          ) : (
            <a
              href={campaign.secondaryLink}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onSecondaryAction(campaign.secondaryLink!);
              }}
              className={`inline-flex min-h-[44px] flex-1 items-center justify-center whitespace-nowrap rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:flex-initial ${secondaryClass}`}
            >
              {campaign.secondaryText}
            </a>
          )}
        </>
      )}
    </div>
  );
}
