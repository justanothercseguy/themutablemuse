import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/providers/StoreProvider";
import { CurtainLoader } from "@/components/chrome/CurtainLoader";
import { CustomCursor } from "@/components/chrome/CustomCursor";
import { RouteStripeWipe } from "@/components/chrome/RouteStripeWipe";
import { FlyToCartLayer } from "@/components/chrome/FlyToCartLayer";
import { Navbar } from "@/components/chrome/Navbar";
import { CartDrawer } from "@/components/chrome/CartDrawer";
import { Footer } from "@/components/chrome/Footer";

export const metadata: Metadata = {
  title: {
    default: "The Mutable Muse — A Story By Design",
    template: "%s | The Mutable Muse",
  },
  description:
    "Whimsical, storybook art & design boutique by @themutablemusee. Shop instant digital calendars, vision boards, planners & wallpapers, tactile printed keepsakes, and custom commissions.",
  openGraph: {
    title: "The Mutable Muse — A Story By Design",
    description:
      "Candy-striped Parisian patisserie meets old-world calligraphy. Digital downloads, printed keepsakes & bespoke art commissions.",
    type: "website",
    locale: "en_IN",
    siteName: "The Mutable Muse",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Great+Vibes&family=Jost:wght@400;500;600;700&family=Pinyon+Script&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-creamIvory text-inkPlum antialiased">
        <StoreProvider>
          <CurtainLoader />
          <CustomCursor />
          <RouteStripeWipe />
          <FlyToCartLayer />
          <Navbar />
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
