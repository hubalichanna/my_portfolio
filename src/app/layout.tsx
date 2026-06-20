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
  title: "Hub Ali Channa | Network Engineer & IT Support",
  description:
    "Hub Ali Channa is a Network Engineer and IT Support professional based in Karachi, Pakistan. Computer Systems Engineering graduate from MUET with expertise in TCP/IP, Cisco networking, CCNA, and IoT solutions.",
  keywords: [
    "Hub Ali Channa",
    "Network Engineer",
    "IT Support Engineer",
    "CCNA Candidate",
    "Cisco Networking",
    "MUET",
    "Karachi",
    "Pakistan",
    "Portfolio",
  ],
  authors: [{ name: "Hub Ali Channa" }],
  creator: "Hub Ali Channa",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Hub Ali Channa | Network Engineer & IT Support",
    description:
      "Computer Systems Engineering graduate passionate about networking, IT support, and building reliable technology solutions.",
    siteName: "Hub Ali Channa Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hub Ali Channa | Network Engineer & IT Support",
    description:
      "Computer Systems Engineering graduate passionate about networking, IT support, and building reliable technology solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
