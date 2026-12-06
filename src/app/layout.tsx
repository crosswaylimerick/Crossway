import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Crossway Castletroy | Christ, Compassion, Community",
  description:
    "A church community in Castletroy, Limerick. Join us as we follow Jesus, care for one another and serve our community.",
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
