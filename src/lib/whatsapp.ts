/** International format, no + (e.g. Egypt: 20 + number). */
export const WHATSAPP_PHONE_E164 = "201092071919";

export type WhatsAppOrderProduct = {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  image: string;
};

function appOrigin() {
  const raw = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (!raw) return "";
  return raw.replace(/\/$/, "");
}

/**
 * WhatsApp “click to chat” for web. Encodes `text` safely (including newlines).
 * @see https://faq.whatsapp.com/general/chats/how-to-use-click-to-chat
 */
export function waMeUrl(text: string, _opts?: { locale?: string }) {
  const url = new URL(`https://wa.me/${WHATSAPP_PHONE_E164}`);
  url.searchParams.set("text", text);
  return url.toString();
}

/**
 * Prefilled order message with image URL, details, and optional link to your site.
 * WhatsApp cannot embed image binaries in `wa.me` links — only text. The photo URL
 * lets the customer (and you) open the product image; set `NEXT_PUBLIC_APP_URL` for a product page link.
 */
export function productOrderWaUrl(
  product: WhatsAppOrderProduct,
  opts: { locale: string }
) {
  const isArabic = opts.locale === "ar";
  const origin = appOrigin();
  const productPage = origin
    ? `${origin}/${opts.locale}/products#${product.id}`
    : "";

  const desc =
    product.description.length > 280
      ? `${product.description.slice(0, 277)}...`
      : product.description;

  const lines = [
    isArabic ? "مرحبًا SnapCart!" : "Hi SnapCart!",
    "",
    isArabic ? "أرغب في طلب هذا المنتج:" : "I'd like to order this product:",
    "",
    `${isArabic ? "الصورة (افتح الرابط)" : "Photo (open link)"}: ${product.image}`,
    "",
    `${isArabic ? "المنتج" : "Product"}: ${product.name}`,
    `${isArabic ? "الكود" : "Code"}: ${product.id}`,
    `${isArabic ? "السعر" : "Price"}: ${product.price} ${product.currency}`,
    "",
    isArabic ? "الوصف:" : "Description:",
    desc,
    "",
  ];

  if (productPage) {
    lines.push(`${isArabic ? "صفحة المنتج" : "Product page"}: ${productPage}`);
    lines.push("");
  }

  lines.push(isArabic ? "الكمية:" : "Quantity:");

  return waMeUrl(lines.join("\n"));
}
