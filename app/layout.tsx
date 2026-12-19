
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PEC Training & Professional Development Portal",
  description:
    "Explore engineering training sessions, technical workshops and Continuing Professional Development opportunities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
