import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Crossway Castletroy | Christ, Compassion, Community",
  description:
    "Crossway is a church community in Castletroy, Limerick. Christ, Compassion, Community.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
