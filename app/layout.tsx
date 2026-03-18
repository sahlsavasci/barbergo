import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "BarberGo",
  description: "Find barbers, skip the queue, and book your slot in minutes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground antialiased">{children}</body>
    </html>
  );
}
