import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Crossway Castletroy | Christ, Compassion, Community",
  description:
    "A church community in Castletroy, Limerick. Faith for real life. Room for everyone.",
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
