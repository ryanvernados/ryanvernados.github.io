import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";


import Navbar from "@/src/components/layout/Navbar";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ryan Vernados",
  description: "Personal portfolio of Ryan Vernados, exploring robotics, embedded systems, computer vision and software engineering.",
};

export default function RootLayout({ 
    children, 
  }: Readonly<{
    children: React.ReactNode
  }>) {
  return (
    <html lang="en">
      <body className={`${jetbrainsMono.variable} antialiased`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
