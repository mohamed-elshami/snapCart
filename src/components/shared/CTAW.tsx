"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { DynamicIcon } from "lucide-react/dynamic";
import {
  productOrderWaUrl,
  waMeUrl,
  type WhatsAppOrderProduct,
} from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { Link } from "@/lib/i18n/navigation";

type Props = {
  onlyIcon?: boolean;
  /**
   * When set, opens WhatsApp with the full product order message
   * (photo URL, SKU, price, description, optional site link — same as ProductCard).
   */
  single?: WhatsAppOrderProduct;
  /** Overrides the default CTA label (e.g. pass a string from `Products` translations). */
  orderLabel?: string;
  className?: string;
};

const linkBaseClass =
  "flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2 text-center text-sm font-medium text-accent-foreground shadow-sm shadow-accent/20 transition-all duration-300 hover:bg-accent/90 hover:shadow-md";

export default function CTAW({
  onlyIcon = false,
  single,
  orderLabel,
  className,
}: Props) {
  const t = useTranslations("CTA");
  const locale = useLocale();
  const defaultMessage = t("defaultMessage");

  const href = single
    ? productOrderWaUrl(single, { locale })
    : waMeUrl(defaultMessage, { locale });

  const label = orderLabel ?? t("orderWhatsApp");

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(linkBaseClass, onlyIcon && "shrink-0", className)}
      locale={locale}
    >
      {!onlyIcon ? (
        <>
          <DynamicIcon
            name="message-square-text"
            size={16}
            xlinkTitle={label}
          />
          <span>{label}</span>
        </>
      ) : (
        <DynamicIcon
          name="message-square-text"
          size={16}
          xlinkTitle={label}
        />
      )}
    </Link>
  );
}
