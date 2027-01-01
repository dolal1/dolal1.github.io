import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import shareImage from "@/content/share/home.jpg";
import { site } from "@/content/site";
import { sharing } from "@/lib/seo";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const text = Figtree({ subsets: ["latin"], variable: "--font-text" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · Full-Stack Engineer`, template: `%s · ${site.name}` },
  description: site.description,
  alternates: { canonical: "./" },
  ...sharing(shareImage, `${site.name}, ${site.role} in ${site.location}`),
  // Proves to Google Search Console that the site is mine. Removing it loses access there.
  verification: { google: "nXSHXLromYE2bW2-OL9o6vcOXh-0uV7EPDhDQNM40fU" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        <header className="top">
          <div className="wrap">
            <Link className="name" href="/">
              {site.name}
            </Link>
            <nav aria-label="Main">
              <Link href="/#projects">Projects</Link>
              <Link href="/#experience">Experience</Link>
              <a href="#contact">Contact</a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="contact" id="contact">
          <div className="wrap">
            <h2>Get in touch</h2>
            <p>
              <a className="email" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
            <ul className="links">
              <li>
                <a href={site.github}>GitHub</a>
              </li>
              <li>
                <a href={site.linkedin}>LinkedIn</a>
              </li>
              <li>{site.location}</li>
            </ul>
            <p className="small">
              © {new Date().getFullYear()} {site.name}
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
