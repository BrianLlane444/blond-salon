import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Blond — A little time for you.", template: "%s | Blond" },
  description: "Discover Blond, a women's salon in Albania by Silvana Llane. Get in touch to arrange your visit.",
  // Keep this incomplete preview out of search results until public launch.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#343c31" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Link className="skip" href="#main">Skip to content</Link>
        <div className="preview">DESIGN PREVIEW <span>·</span> English edition</div>
        <header>
          <Link className="logo" href="/" aria-label="Blond home">Blond</Link>
          <Navigation />
        </header>
        <main id="main" tabIndex={-1}>{children}</main>
        <footer>
          <Link className="logo" href="/" aria-label="Blond home">Blond</Link>
          <span>A little time for you.</span><span>© {new Date().getFullYear()} Blond</span>
        </footer>
      </body>
    </html>
  );
}
