"use client";

import Image from "next/image";
import { useCallback, useState } from "react";

/** Public asset used when the remote image fails or is missing */
export const PRODUCT_IMAGE_FALLBACK = "/snapCartLogoDark.png";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
};

function ProductImageInner({ src, alt, sizes, className }: Props) {
  const [failed, setFailed] = useState(false);

  const resolvedSrc = src?.trim() ? src : PRODUCT_IMAGE_FALLBACK;
  const imgSrc = failed ? PRODUCT_IMAGE_FALLBACK : resolvedSrc;

  const onError = useCallback(() => {
    setFailed(true);
  }, []);

  const unoptimized =
    imgSrc.startsWith("http://") || imgSrc.startsWith("https://");

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill
      className={className}
      sizes={sizes}
      unoptimized={unoptimized}
      onError={onError}
    />
  );
}

/** Remounts when `src` changes so a previous error does not stick to a new product URL. */
export function ProductImage(props: Props) {
  return <ProductImageInner key={props.src} {...props} />;
}
