import type { Metadata } from "next";
import { LanguageProvider } from "@/components/LanguageContext";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import Chatbot from "@/components/ai/Chatbot";
import "@/app/globals.css";

import CustomCursor from "@/components/public/CustomCursor";

export const metadata: Metadata = {
  title: "Vels University | Premium Private University in Chennai, India",
  description: "Experience world-class education at Vels University (VISTAS) Chennai. NAAC accredited, NIRF ranked. Admissions open 2026 for B.Tech, MBA, Law, Aviation, and Pharmacy.",
  keywords: "Vels University, VISTAS, Chennai University, Admissions 2026, Engineering, MBA, Law, Pharmacy, Aviation",
  openGraph: {
    title: "Vels University | Admissions Open 2026",
    description: "Build a premium future. Explore B.Tech, MBA, Pharmacy, Aviation, and Law programs at Vels University, Chennai.",
    type: "website",
    locale: "en_US",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen flex flex-col bg-[#F7FAFC] text-[#0A2540]">
        <LanguageProvider>
          <CustomCursor />
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
          <Chatbot />
        </LanguageProvider>
      </body>
    </html>
  );
}
