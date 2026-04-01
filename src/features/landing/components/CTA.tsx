import CTAW from "@/components/shared/CTAW";
import { getTranslations } from "next-intl/server";
import React from "react";

export default async function CTA() {
  const t = await getTranslations("CTA");
  return (
    <section className="container mx-auto py-24 lg:py-[96px] px-5 md:px-0   ">
      <article className="bg-primary rounded-xl w-full p-20 flex flex-col justify-center items-center">
        <h2 className="text-3xl md:text-4xl lg:text-6xl font-extrabold font-manrope text-[#705D00]">
          {t("title")}
        </h2>
        <p className="text-base lg:text-xl font-medium font-sans text-black/70 mt-2">
          {t("subtitle")}
        </p>
        <CTAW className="w-full max-w-[380px] h-[56px] lg:h-[68px] mt-6  text-base lg:text-xl shadow-lg shadow-accent" />
      </article>
    </section>
  );
}
