import type { Metadata } from "next";
// @ts-expect-error --- IGNORE ---
import "./globals.css";

export const metadata: Metadata = {
  title: "MK Bhavyasree — Portfolio",
  description: "Curatorial, research, exhibition & architectural support.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-blue-100 selection:text-blue-900">
        {children}
      </body>
    </html>
  );
}
