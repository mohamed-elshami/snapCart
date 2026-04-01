import Landing from "@/features/landing/components/Landing";
import { createMetadata } from "@/lib/seo/seo";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({}: Props) {
  return <Landing />;
}
