import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sony WH-1000XM6 | Silence, Perfected",
  description: "The ultimate noise cancelling experience. Re-engineered for pure sound and cinematic scrollytelling.",
  openGraph: {
    title: "Sony WH-1000XM6 | Silence, Perfected",
    description: "Experience the evolution of sound with the new Sony WH-1000XM6.",
    url: "https://sony-wh1000xm6.netlify.app",
    siteName: "Sony WH-1000XM6 Showcase",
    images: [
      {
        url: "/hero.png",
        width: 1200,
        height: 630,
        alt: "Sony WH-1000XM6 Headphones",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sony WH-1000XM6 | Silence, Perfected",
    description: "Re-engineered for pure sound and cinematic scrollytelling.",
    images: ["/hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className={`${inter.className} min-h-screen bg-[#050505] text-white selection:bg-blue-500/30`}>
        {children}
      </body>
    </html>
  );
}
