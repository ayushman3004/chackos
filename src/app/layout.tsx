import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Chakos Kerala Kitchen & Bar | Panjim, Goa",
  description: "A boutique Kerala kitchen and bar in Fontainhas, Panjim, Goa. Serving authentic Malayali soul food, fresh appams, and signature cocktails with cozy Goan vibes.",
  openGraph: {
    title: "Chakos Kerala Kitchen & Bar | Panjim, Goa",
    description: "Experience food beyond taste. Boutique Kerala kitchen and bar located in Fontainhas, Panjim.",
    images: [{ url: "https://mychakos.in/cdn/shop/files/IMG_20231128_114856_679.jpg" }],
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream-100 text-charcoal-900 font-sans">
        {children}
      </body>
    </html>
  );
}

