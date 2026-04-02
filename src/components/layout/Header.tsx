"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Menu, Moon, Sun } from "lucide-react";
import { Link } from "@/lib/i18n/navigation";
import CTAW from "@/components/shared/CTAW";
import { useTranslations } from "next-intl";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useThemeStore } from "@/store";
import SwitchLang from "../shared/SwitchLang";

const navLinkClassName =
  "text-xs font-bold uppercase font-manrope after:content-[''] after:block after:w-full after:h-0.5 after:bg-primary after:rounded-full after:transition-all after:duration-300 hover:after:scale-x-100 after:scale-x-0 relative after:origin-left";

export default function Header() {
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDarkMode = theme === "dark";

  const t = useTranslations("Header");
  const navigation = useMemo(
    () => [
      { name: t("product"), href: "/#fetureProducts" },
      { name: t("features"), href: "/#howItWork" },
      { name: t("testimonials"), href: "/#testimonials" },
      { name: t("whyUs"), href: "/#whyUs" },
      { name: t("contact"), href: "#contact" },
    ],
    [t]
  );

  return (
    <header
      className={cn(
        "container fixed inset-x-0 top-4 z-50 mx-auto flex h-16 items-center justify-between gap-4 rounded-4xl border border-border/60 bg-white px-4 shadow-sm shadow-neutral-900/20 dark:border-border/40 dark:bg-black dark:shadow-secondary/20 sm:top-5 sm:px-6 lg:px-10"
      )}
    >
      <Link id="logo" className="flex shrink-0 items-center gap-2" href="/">
        <Image
          src={isDarkMode ? "/favicon.ico" : "/favicon.ico"}
          alt="SnapCart Logo"
          width={150}
          height={150}
          className="size-10 cursor-pointer rounded-full object-contain shadow-md transition-all duration-300 hover:shadow-lg"
          priority
          loading="eager"
        />
        <span className=" text-lg font-extrabold uppercase font-manrope ">
          Snap Cart
        </span>
      </Link>

      <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
        {navigation.map((item, index) => (
          <Link key={index} href={item.href} className={navLinkClassName}>
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="hidden items-center gap-3 lg:flex">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="shrink-0 cursor-pointer"
          onClick={toggleTheme}
          aria-label={isDarkMode ? "Light mode" : "Dark mode"}
        >
          {isDarkMode ? (
            <Sun className="size-5 cursor-pointer " aria-hidden />
          ) : (
            <Moon className="size-5 cursor-pointer " aria-hidden />
          )}
        </Button>
        <SwitchLang />
        <CTAW />
      </div>

      <div className="flex items-center gap-2 lg:hidden">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="cursor-pointer"
          onClick={toggleTheme}
          aria-label={isDarkMode ? "Light mode" : "Dark mode"}
        >
          {isDarkMode ? (
            <Sun className="size-5 cursor-pointer " aria-hidden />
          ) : (
            <Moon className="size-5 cursor-pointer " aria-hidden />
          )}
        </Button>
        <SwitchLang />
        <CTAW onlyIcon />
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              className={cn(
                buttonVariants({ variant: "outline", size: "icon" }),
                "shrink-0"
              )}
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="flex flex-col">
            <SheetHeader>
              <SheetTitle className="text-start">Menu</SheetTitle>
            </SheetHeader>
            <nav
              className="mt-6 flex flex-1 flex-col gap-1"
              aria-label="Mobile menu"
            >
              {navigation.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3 py-3 text-base font-bold uppercase font-manrope hover:bg-muted",
                    navLinkClassName,
                    "after:hidden"
                  )}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
            <div className="mt-auto border-t border-border pt-6">
              <CTAW />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
