import React from "react";
import { getTranslations } from "next-intl/server";
import { DynamicIcon } from "lucide-react/dynamic";

export default async function HowItWork() {
  const t = await getTranslations("HowItWork");
  return (
    <section className="container mx-auto py-24 lg:py-[96px]" id="howItWork">
      <article className="text-center">
        <h2 className="text-3xl lg:text-4xl font-bold font-manrope">
          {t("title")}
        </h2>
        <p className="text-sm lg:text-base font-medium font-sans text-secondary/70">
          {t("subtitle")}
        </p>
      </article>

      <div className="flex justify-center  lg:items-stretch items-center  lg:flex-row flex-col gap-8 mt-16">
        {/* step 1 */}
        <div className="flex flex-col items-center gap-6 bg-white dark:bg-black rounded-xl p-8 max-w-[390px] drop-shadow-2xl w-full">
          <div className="bg-primary size-16 rounded-xl rotate-12 flex items-center justify-center">
            <DynamicIcon name="search" size={24} className="text-neutral-500" />
          </div>
          <h3 className="text-2xl font-bold font-manrope">{t("step1")}</h3>
          <p className="text-sm lg:text-base font-medium font-sans text-secondary/70 text-center">
            {t("step1Description")}
          </p>
        </div>
        {/* step 2 */}
        <div className="flex flex-col items-center gap-6 bg-white dark:bg-black rounded-xl p-8 max-w-[390px] drop-shadow-2xl w-full">
          <div className="bg-green-300 size-16 rounded-xl -rotate-12 flex items-center justify-center">
            <DynamicIcon
              name="mouse-pointer-click"
              size={24}
              className="text-accent"
            />
          </div>
          <h3 className="text-2xl font-bold font-manrope">{t("step2")}</h3>
          <p className="text-sm lg:text-base font-medium font-sans text-secondary/70 text-center">
            {t("step2Description")}
          </p>
        </div>
        {/* step 3 */}
        <div className="flex flex-col items-center gap-6 bg-white dark:bg-black rounded-xl p-8 max-w-[390px] drop-shadow-2xl w-full">
          <div className="bg-secondary size-16 rounded-xl rotate-8 flex items-center justify-center">
            <DynamicIcon
              name="check-circle-2"
              size={24}
              className="text-white dark:text-black"
            />
          </div>
          <h3 className="text-2xl font-bold font-manrope">{t("step3")}</h3>
          <p className="text-sm lg:text-base font-medium font-sans text-secondary/70 text-center">
            {t("step3Description")}
          </p>
        </div>
      </div>
    </section>
  );
}
