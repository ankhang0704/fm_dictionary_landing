import type { Metadata, Viewport } from "next";
import { Noto_Sans, Overpass } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LanguageProvider } from "@/context/LanguageContext";
import { APP_STORE_URL, SITE_URL, pageMetadata } from "@/lib/site";

const overpass = Overpass({
  subsets: ["latin", "latin-ext", "vietnamese"],
  variable: "--font-overpass",
  display: "swap",
});

/* Overpass has no phonetic symbols, so transcriptions use Noto Sans. */
const ipa = Noto_Sans({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-ipa",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata(
    "/",
    "Tra 1.847 thuật ngữ quản lý tòa nhà bằng tiếng Anh hoặc tiếng Việt, học bằng thẻ ghi nhớ và luyện phát âm. Có trên iPhone và Android.",
  ),
  icons: {
    icon: [{ url: "/icons/icon-32.png", sizes: "32x32" }, { url: "/icons/icon-192.png", sizes: "192x192" }],
    apple: "/icons/icon-192.png",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "FM Dictionary",
  applicationCategory: "EducationalApplication",
  operatingSystem: "iOS, Android",
  url: SITE_URL,
  installUrl: APP_STORE_URL,
  inLanguage: ["vi", "en"],
  offers: { "@type": "Offer", price: "0", priceCurrency: "VND" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${overpass.variable} ${ipa.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <LanguageProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
