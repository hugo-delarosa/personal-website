import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hugo De la Rosa - CTO & Senior Software Engineer",
  description: "Chief Technology Officer and Senior Software Engineer based in Vancouver, BC. Building scalable SaaS products and leading engineering teams with 10+ years of experience in full-stack development and cloud architecture.",
  keywords: ["Hugo De la Rosa", "CTO", "Software Engineer", "Vancouver", "Laravel", "TypeScript", "React", "AWS", "SaaS", "AppAmbit"],
  authors: [{ name: "Hugo De la Rosa", url: "https://hugodelarosa.dev" }],
  creator: "Hugo De la Rosa",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hugodelarosa.dev",
    title: "Hugo De la Rosa - CTO & Senior Software Engineer",
    description: "Building scalable SaaS products and leading engineering teams. 10+ years turning complex business problems into reliable systems.",
    siteName: "Hugo De la Rosa",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hugo De la Rosa - CTO & Senior Software Engineer",
    description: "Building scalable SaaS products and leading engineering teams. 10+ years of experience.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
