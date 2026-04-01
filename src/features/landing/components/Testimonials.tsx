import { StarIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import React from "react";

function initialsFromName(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const testimonials = [
  {
    name: "Ahmed Hassan",
    rating: 5,
    comment: `SnapCart is a game changer. I ordered a
new watch while sitting on my couch, and
it arrived the next morning. WhatsApp
ordering is so natural!`,
  },
  {
    name: "Sarah James",
    rating: 4,
    comment: `Finally, an online shop that doesn't
require me to fill out a million forms. The
team is super responsive on WhatsApp.
Highly recommended!`,
  },
  {
    name: "Ali Mohamed",
    rating: 5,
    comment: `I've been using SnapCart for a few
months now, and I've never had a better
shopping experience. The products are
always delivered on time, and the
customer service is top-notch.`,
  },
];
export default async function Testimonials() {
  const t = await getTranslations("Testimonials");
  return (
    <section
      className="py-24 lg:py-[96px] px-5 md:px-0 bg-white/50 dark:bg-black/20"
      id="testimonials"
    >
      <article className="flex flex-col gap-4 text-center justify-center items-center">
        <h2 className="text-3xl lg:text-4xl font-bold font-manrope">
          {t("title")}
        </h2>
        <div className="flex gap-1 justify-center items-center">
          {Array(5)
            .fill(0)
            .map((_, index) => (
              <StarIcon
                key={index}
                size={20}
                className="text-primary fill-primary"
              />
            ))}
        </div>
      </article>
      <div className="container mx-auto lg:mt-16 mt-10 flex flex-col lg:flex-row justify-center items-center lg:items-stretch gap-8">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.name}
            className="flex flex-col justify-between gap-4 bg-background rounded-xl p-8 drop-shadow-2xl w-full max-w-[390px] shadow "
          >
            <q className="text-sm lg:text-base font-medium font-inter text-secondary/70">
              {testimonial.comment}
            </q>

            <div className="flex  items-center gap-4  pt-6">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-bold tracking-tight text-primary ring-2 ring-primary/20 dark:bg-primary/25 dark:ring-primary/30"
                aria-hidden
              >
                {initialsFromName(testimonial.name)}
              </div>
              <div className="flex flex-col gap-1 font-inter">
                <h3 className="text-base font-bold ">{testimonial.name}</h3>
                <p className="text-sm text-secondary/70">Verified Buyer</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
