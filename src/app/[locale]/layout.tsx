import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/lib/i18n/routing";
import { Providers } from "@/providers/Providers";
import MainLayout from "@/components/layout/MainLayout";
import PageViewTracker from "@/components/analytics/PageViewTracker";
import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo/seo";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { Inter, Manrope } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope-stack" });

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("seo.home");
  const rawKeywords = t.raw("keywords");
  const keywords = Array.isArray(rawKeywords)
    ? (rawKeywords as string[])
    : [];
  return createMetadata({
    title: t("title"),
    description: t("description"),
    keywords,
    image: {
      url: "/snapCartLogo.png",
      alt: "SnapCart Logo",
      width: 1000,
      height: 1000,
    },
    locale,
    type: "website",
    siteName: "SnapCart",
    urlPath: "/",
    publishedTime: new Date().toISOString(),
    modifiedTime: new Date().toISOString(),
  });
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${inter.variable} ${manrope.variable}`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col items-center justify-between bg-neutral-200 dark:bg-neutral-800"
      >
        <NextIntlClientProvider>
          <Providers>
            <PageViewTracker />
            <MainLayout>{children}</MainLayout>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
