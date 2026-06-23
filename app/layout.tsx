import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "Streamline GR | Business Process Optimization · Grand Rapids",
  description:
    "Helping small business owners in Grand Rapids and West Michigan build systems that let their business run without them in the middle of everything.",
  openGraph: {
    title: "Streamline GR | Business Process Optimization",
    description:
      "Build the systems that let your business run without you in the middle of everything.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="bg-cream font-inter text-navy antialiased">
        <Nav />
        <main>{children}</main>
      </body>
    </html>
  );
}
