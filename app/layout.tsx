import type { Metadata } from "next";
import type { ReactNode } from "react";
import Footer from "../components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://bgkhandyservices.com"),
  title: {
    default: "BGK Handy Services | Home Repairs in Lima, Ohio",
    template: "%s | BGK Handy Services",
  },
  description:
    "Roofing, handyman services, and property maintenance in Lima, Ohio and nearby communities. Call BGK Handy Services to discuss your project.",
  openGraph: {
    type: "website",
    siteName: "BGK Handy Services",
    title: "BGK Handy Services | Home Repairs in Lima, Ohio",
    description:
      "Roofing, handyman services, and property maintenance in Lima, Ohio and nearby communities.",
    url: "https://bgkhandyservices.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
