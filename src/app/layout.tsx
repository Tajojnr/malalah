import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import Assistant from "@/components/Assistant";
import Battery from "@/components/Battery";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = { title: "Malalah Power Solutions Ltd", description: "Power That Never Fails." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <div className="splash"><Battery /></div>
        <Navbar />
        {children}
        <Footer />
        <Assistant />
      </body>
    </html>
  );
}