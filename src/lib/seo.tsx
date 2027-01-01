import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import { site } from "@/content/site";

/** Tags for link previews. Next.js replaces these as a whole, so every page sets all of them. */
export function sharing(image: StaticImageData, alt: string): Metadata {
  const images = [{ url: image.src, width: image.width, height: image.height, alt }];
  return {
    openGraph: { type: "website", siteName: site.name, locale: "en_GB", url: "./", images },
    twitter: { card: "summary_large_image", images },
  };
}

export const personId = `${site.url}/#person`;

/** Facts for search engines. "<" is escaped so text can never close the script tag. */
export function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
