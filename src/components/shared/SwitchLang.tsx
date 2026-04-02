"use client";

import { Languages } from "lucide-react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/lib/i18n/navigation";
import { routing } from "@/lib/i18n/routing";
import { Button } from "@/components/ui/button";

type Locale = (typeof routing.locales)[number];

export default function SwitchLang() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  const nextLocale: Locale = locale === "en" ? "ar" : "en";
  const label = nextLocale.toUpperCase();

  const onSwitch = () => {
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={onSwitch}
      aria-label={`Switch language to ${nextLocale}`}
      className="gap-1.5 font-semibold"
    >
      <Languages className="size-4" aria-hidden />
      <span>{label}</span>
    </Button>
  );
}
