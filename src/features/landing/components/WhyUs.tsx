import React from "react";
import { getTranslations } from "next-intl/server";
import { DynamicIcon } from "lucide-react/dynamic";

export default async function whyUs() {
  const t = await getTranslations("WhyUs");
  const features = [
    {
      title: t("feature1"),
      description: t("desc1"),
      icon: (
        <DynamicIcon
          name="zap"
          size={32}
          strokeWidth={3}
          className="text-accent"
        />
      ),
    },
    {
      title: t("feature2"),
      description: t("desc2"),
      icon: (
        <DynamicIcon
          name="user-round-check"
          size={32}
          strokeWidth={3}
          className="text-accent"
        />
      ),
    },
    {
      title: t("feature3"),
      description: t("desc3"),
      icon: (
        <DynamicIcon
          name="credit-card"
          size={32}
          strokeWidth={3}
          className="text-accent"
        />
      ),
    },
    {
      title: t("feature4"),
      description: t("desc4"),
      icon: (
        <DynamicIcon
          name="message-circle"
          size={32}
          strokeWidth={3}
          className="text-accent"
        />
      ),
    },
  ];

  const whyUs = [t("title1"), t("title2"), t("title3")];

  return (
    <section 
      className="container mx-auto py-24 lg:py-[96px] grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-16 xl:gap-[80px] px-5 md:px-0"
      id="whyUs"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-fit mx-auto order-2 lg:order-1 ">
        {features.map((item) => (
          <div
            key={item.title}
            className="flex flex-col gap-4 bg-background rounded-xl p-8 drop-shadow-2xl md:w-fit w-full max-w-[276px] md:max-w-none"
          >
            {item.icon}
            <h3 className="text-2xl font-bold font-manrope">{item.title}</h3>
            <p className="text-sm lg:text-base font-medium font-inter text-secondary/70">
              {item.description}
            </p>
          </div>
        ))}
      </div>
      <article className="grid grid-cols-1 gap-6 order-1 lg:order-2">
        <h2 className="text-3xl lg:text-5xl font-bold font-manrope">
          {t("title")}
        </h2>
        <p className="text-sm lg:text-base font-medium font-inter text-secondary/70">
          {t("subtitle")}
        </p>
        <div className="grid grid-cols-1 gap-5  ">
          {whyUs.map((item) => (
            <h3
              key={item}
              className="text-base font-semibold font-inter flex items-center gap-2"
            >
              <DynamicIcon
                name="check-circle"
                size={20}
                strokeWidth={3}
                className="text-accent"
              />
              {item}
            </h3>
          ))}
        </div>
      </article>
    </section>
  );
}
