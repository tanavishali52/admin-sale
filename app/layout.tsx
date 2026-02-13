import type { Metadata } from "next";
import { Outfit, Space_Mono } from "next/font/google";
import { ReduxProvider } from "@/components/providers/ReduxProvider";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Smart Sales – Admin & Salesman",
  description: "Smart Sales & Order Management. Reference: Cosmonyx.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${outfit.variable} ${spaceMono.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body className={outfit.className}>
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
