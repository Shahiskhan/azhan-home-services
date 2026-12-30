import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/language";
import { Footer, Header, WhatsAppFloat } from "@/components/site";
import { contact } from "@/lib/content";

export const metadata: Metadata = {
  title: {
    default: "Khan Company | AC & Appliance Repair in Rawalpindi | خان کمپنی",
    template: "%s | Khan Company"
  },
  description: "AC repair Rawalpindi, refrigerator and home appliance repair, installation and pest control. خان کمپنی راولپنڈی میں اے سی، فریج، گھریلو آلات کی مرمت اور پیسٹ کنٹرول۔",
  keywords: [
    "AC repair Rawalpindi", "fridge repair near me", "pest control Rawalpindi",
    "اے سی مرمت راولپنڈی", "فریج مرمت راولپنڈی", "راولپنڈی پیسٹ کنٹرول"
  ],
  openGraph: {
    title: "Khan Company | Home Services in Rawalpindi",
    description: "AC, refrigerator, appliance repair and pest control in Rawalpindi. راولپنڈی میں گھریلو سروسز۔",
    locale: "en_PK",
    type: "website"
  },
  icons: { icon: "/images/icon.png" }
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Khan Company",
  telephone: contact.phone,
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Rawalpindi",
    addressCountry: "PK"
  },
  areaServed: "Rawalpindi, Pakistan",
  availableLanguage: ["English", "Urdu"],
  priceRange: "Contact for current rates"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&family=Noto+Nastaliq+Urdu:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <LanguageProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFloat />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
        </LanguageProvider>
      </body>
    </html>
  );
}
