import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ResponssiveNav from "./components/Home/Navbar/ResponssiveNav";
import Footer from "./components/Home/Footer/Footer";
const interSans = Inter({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Portfolio of a developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ scrollBehavior: "smooth" }}>
      <body className={`${interSans.className} antialiased  bg-[#0d0d1f]`}>
        <ResponssiveNav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
