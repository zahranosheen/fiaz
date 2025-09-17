import "./globals.css";
import type { Metadata } from "next";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: "Math Teacher",
  description: "Simple Math Teacher Website in Next.js + TypeScript",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Navbar Component */}
        <Navbar />
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
