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

const DEFAULT_MESSAGE = "Hello, I have a question about your product";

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

  const href = single
    ? productOrderWaUrl(single, { locale })
    : waMeUrl(DEFAULT_MESSAGE);

  const label = orderLabel ?? t("orderWhatsApp");

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(linkBaseClass, onlyIcon && "shrink-0", className)}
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
    </a>
  );
}
