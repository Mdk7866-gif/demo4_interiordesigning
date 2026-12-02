import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { ContactDock } from "@/components/ContactDock";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Studio Kesar — Interior design in Ahmedabad",
    template: "%s · Studio Kesar",
  },
  description:
    "Studio Kesar is an Ahmedabad interior studio for homes, workplaces, campuses, hospitality, and exterior design.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="min-h-full">
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <div className="site-shell flex min-h-full flex-col">
          <Navbar />
          <main id="content" className="site-main flex-1">
            {children}
          </main>
          <Footer />
        </div>
        <ContactDock />
      </body>
    </html>
  );
}
