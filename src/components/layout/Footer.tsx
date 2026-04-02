import { Link } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { DynamicIcon } from "lucide-react/dynamic";
import { getTranslations } from "next-intl/server";
import React from "react";

export default async function Footer() {
  const t = await getTranslations("Footer");
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="bg-black text-white/70 w-full pt-16 pb-8 font-inter"
    >
      <div className="container mx-auto px-5  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* logo */}
        <div className="flex flex-col gap-6">
          <h2 className="text-xl font-semibold text-white">SnapCart</h2>
          <p className=" text-sm ">
            {t("brandDescription")}
          </p>
          <div className="flex items-center  gap-4 ">
            <FooterLink target="_blank" href="https://creiden.com">
              <DynamicIcon name="globe" size={20} />
            </FooterLink>
            <FooterLink target="_blank" href="mailto:info@creiden.com">
              <DynamicIcon name="mail" size={20} />
            </FooterLink>
            <FooterLink target="_blank" href="tel:923123456789">
              <DynamicIcon name="phone-call" size={20} />
            </FooterLink>
          </div>
        </div>
        {/* Shop */}
        <div className="flex flex-col gap-6">
          <h2 className="text-xs font-bold font-manrope  text-white">{t("shopTitle")}</h2>
          <div className="flex flex-col gap-5">
            <FooterLink href="/#fetureProducts">{t("browseProducts")}</FooterLink>
            <FooterLink href="/#howItWork">{t("howItWorks")}</FooterLink>
            <FooterLink href="/#fetureProducts">{t("featuredItems")}</FooterLink>
            <FooterLink href="/products">{t("whatsAppStore")}</FooterLink>
          </div>
        </div>
        {/* compant */}
        <div className="flex flex-col gap-6">
          <h2 className="text-xs font-bold font-manrope  text-white">{t("companyTitle")}</h2>
          <div className="flex flex-col gap-5">
            <FooterLink href="/#contact">{t("privacyPolicy")}</FooterLink>
            <FooterLink href="/#contact">{t("termsOfService")}</FooterLink>
            <FooterLink href="/#contact">{t("contactUs")}</FooterLink>
            <FooterLink href="/#contact">{t("faqs")}</FooterLink>
          </div>
        </div>
        {/* newsletter*/}
        <div className="flex flex-col gap-6">
          <h2 className="text-xs font-bold font-manrope  text-white">{t("newsletterTitle")}</h2>
          <p className=" text-sm ">{t("newsletterSubtitle")}</p>

          <form className="flex flex-col gap-2">
            <div className="flex items-stretch ">
              <label htmlFor="footer-newsletter-email" aria-label={t("emailAddress")} className="flex-1 border border-white/20 rounded-lg rounded-r-none">
                <input
                  id="footer-newsletter-email"
                  type="email"
                  placeholder={t("emailAddress")}
                  className="px-3 py-2 text-white/70 text-sm font-inter w-full outline-none bg-transparent "
                />
              </label>
              <Button
                type="submit"
                aria-label={t("subscribe")}
                className="bg-accent h-full rounded-s-none border border-accent cursor-pointer"
                variant={"default"}
                size={"icon-lg"}
              >
                <DynamicIcon name="send-horizonal" size={20} className="text-white" />
              </Button>
            </div>
          </form>
        </div>

      </div>
      <div className="flex flex-col md:flex-row justify-between items-center gap-2 container mx-auto px-5 mt-10">
        <p className="text-xs text-white/70">
          {t("copyright", { year })}
        </p>
        <p className="text-sm text-white/70">
          {t("poweredBy")}{" "}
          <Link href="https://creiden.com" target="_blank" rel="noopener noreferrer" className="text-white">Creiden</Link>
        </p>
      </div>
    </footer>
  );
}

const FooterLink = ({
  href,
  children,
  target = "_self",
  className,
}: {
  href: string;
  children: React.ReactNode;
  target?: string;
  className?: string;
}) => {
  return (
    <Link
      href={href}
      target={target}
      rel="noopener noreferrer"
      className={cn("hover:text-white w-fit transition-all duration-300 hover:scale-110 origin-left text-sm", className)}
    >
      {children}
    </Link>
  );
};
