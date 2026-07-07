import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DoeFlix",
  description: "A private Netflix-inspired memory gallery."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-obsidian font-sans antialiased">{children}</body>
    </html>
  );
}


