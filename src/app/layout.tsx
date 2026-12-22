import type { Metadata, Viewport } from "next";
import { Noto_Sans, Noto_Sans_Devanagari, Noto_Sans_Georgian, Noto_Sans_Hebrew, Sigmar } from "next/font/google";
import "./globals.css";

const notoSans = Noto_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  display: "swap",
});

const notoSansHebrew = Noto_Sans_Hebrew({
  subsets: ["hebrew"],
  variable: "--font-hebrew",
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  display: "swap",
});

const notoSansGeorgian = Noto_Sans_Georgian({
  subsets: ["georgian"],
  variable: "--font-georgian",
  display: "swap",
});

const sigmar = Sigmar({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-display-latin",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.misisimi.com"),
  title: "misisimi — Done is better than perfect.",
  description: "Misi and Csaba build practical AI and automation systems. Explore the comic, calculate the value of your time, and book a 48-hour diagnostic.",
  openGraph: {
    title: "misisimi — Done is better than perfect.",
    description: "Misi and Csaba build practical AI and automation systems. Explore the comic, calculate the value of your time, and book a 48-hour diagnostic.",
    url: "https://www.misisimi.com",
    siteName: "misisimi",
    type: "website",
    images: [
      {
        url: "/brand/social-preview.jpg",
        width: 1200,
        height: 630,
        alt: "misisimi comic cover: Misi and Csaba — Done > Perfect. 48H Diagnostic.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "misisimi — Done is better than perfect.",
    description: "Misi and Csaba build practical AI and automation systems. Explore the comic, calculate the value of your time, and book a 48-hour diagnostic.",
    images: ["/brand/social-preview.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${notoSans.variable} ${notoSansHebrew.variable} ${notoSansDevanagari.variable} ${notoSansGeorgian.variable} ${sigmar.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
