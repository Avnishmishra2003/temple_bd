import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Barahi Dham – Jai Maa Barahi | Hussainabad, Palamu, Jharkhand",
  description:
    "Barahi Dham is a sacred spiritual destination in Hussainabad, Palamu, Jharkhand. Witness the vision of the 551-ft Maa Durga Temple and 151-ft Navagraha Temple. Donate, volunteer, and be part of a historic spiritual mission.",
  keywords: [
    "Barahi Dham",
    "Maa Durga Temple",
    "Palamu",
    "Jharkhand",
    "Hindu Temple",
    "Spiritual Destination",
    "Navagraha Temple",
  ],
  openGraph: {
    title: "Barahi Dham – Jai Maa Barahi",
    description:
      "Sacred spiritual destination in Hussainabad, Palamu, Jharkhand. Home of the visionary 551-ft Maa Durga Temple.",
    images: ["/images/temple-vision.jpg"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
