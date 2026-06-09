import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export const metadata: Metadata = {
  title: "Ricciya — Premium Barber Shop & Men's Grooming",
  description:
    "Ricciya is a premium barber shop offering precision cuts, timeless style, beard grooming, and luxury men's grooming experiences. Book your appointment today.",
  keywords: [
    "barber shop",
    "men's grooming",
    "haircut",
    "beard trim",
    "Ricciya",
    "premium barber",
    "fade haircut",
  ],
  openGraph: {
    title: "Ricciya — Premium Barber Shop",
    description: "Precision Cuts. Timeless Style. Experience premium grooming at Ricciya.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-dark text-white antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
