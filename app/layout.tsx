import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Special Sits Digest — Live Feed",
  description: "Real-time SEC filing feed for special situations investors",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-200 antialiased">
        {children}
      </body>
    </html>
  );
}
