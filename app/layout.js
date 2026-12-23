import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactDock from "@/components/ContactDock";
import RequestProvider from "@/components/RequestProvider";
import { SITE } from "@/lib/config";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const body = Figtree({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Times Travels | Air tickets, hotels and holidays from Austin, Texas",
    template: "%s | Times Travels",
  },
  description: SITE.tagline,
  openGraph: {
    title: "Times Travels",
    description: SITE.tagline,
    url: SITE.url,
    siteName: "Times Travels",
    images: ["/logo.jpg"],
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-US" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <RequestProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <ContactDock />
        </RequestProvider>
      </body>
    </html>
  );
}
