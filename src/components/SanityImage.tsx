"use client";

import Image, { type ImageProps } from "next/image";

// Sanity sizes and compresses each image once, so Next doesn't compress it a second time.
// fit=max means an image is never enlarged past its original.
const sanityLoader = ({ src, width }: { src: string; width: number }) => {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("fit", "max");
  url.searchParams.set("auto", "format");
  url.searchParams.set("q", "90");
  return url.href;
};

// `src` is a urlFor() URL with no size set
export default function SanityImage({ alt, ...props }: Omit<ImageProps, "loader" | "quality">) {
  return <Image {...props} alt={alt} loader={sanityLoader} />;
}
