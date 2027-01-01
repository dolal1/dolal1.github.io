import type { NextConfig } from "next";

const config: NextConfig = {
  // Build plain files into out/, so any static host can serve the site.
  output: "export",
  // Resizing images on request needs a server, which a static site does not have.
  images: { unoptimized: true },
};

export default config;
