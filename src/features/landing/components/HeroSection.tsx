import CTAW from "@/components/shared/CTAW";
import { Link } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utils";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import React from "react";

export default async function heroSection() {
  const t = await getTranslations("HeroSection");
  return (
    <section
      className="min-h-[75dvh] w-full bg-white dark:bg-black  pt-24 pb-10 flex items-center justify-center px-5 md:px-0  relative"
      aria-labelledby="snapcart"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2  gap-10 items-center container mx-auto relative">
        <div className="relative z-10">
          <p className="text-sm font-bold font-sans bg-primary text-black  w-fit px-2 py-px rounded-2xl">
            {t("subtitle")}
          </p>
          <h1
            className="lg:text-7xl md:text-6xl text-5xl  font-extrabold font-manrope flex flex-col gap-2 my-8"
            id="snapcart"
            aria-label="SnapCart"
          >
            <span>{t("title").split(" ").splice(0, 2).join(" ")}</span>
            <span className="flex items-center gap-2">
              <span>{t("title").split(" ").splice(2, 1).join(" ")}</span>
              <span className="text-primary bg-black px-2 py-2 rounded">
                {t("title").split(" ").splice(3).join(" ")}
              </span>
            </span>
          </h1>
          <h2 className="lg:text-lg md:text-base text-sm font-medium font-sans text-secondary/70">
            {t("description")}
          </h2>
          <div className="flex items-center sm:flex-row flex-col  sm:gap-10 gap-4 mt-4">
            <CTAW />
            <Link
              href="#fetureProducts"
              className="bg-secondary/30 text-secondary font-bold   px-6 py-2 rounded-2xl"
            >
              {t("browserProducts")}
            </Link>
          </div>
        </div>
        <div
          className="flex items-center w-full justify-center 
          lg:static absolute top-1/2 inset-s-1/2  -translate-y-1/2 lg:translate-y-0 rtl:translate-x-1/2 rtl:lg:translate-x-0 -translate-x-1/2 lg:translate-x-0   "
        >
          <Image
            src="/snapCartLogo.png"
            alt="SnapCart Logo"
            width={500}
            height={500}
            className={cn(
              " w-9/12 rounded-2xl max-w-96  object-contain shadow-2xl ",
              "drop-shadow-2xl backdrop-blur-lg blur lg:blur-none opacity-60 lg:opacity-100 "
            )}
          />
        </div>
      </div>
    </section>
  );
}
