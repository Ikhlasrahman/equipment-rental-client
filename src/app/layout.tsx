import type { Metadata } from "next";
import { Fanwood_Text, Kulim_Park } from "next/font/google";
import "./globals.css";

// Body font: Kulim Park
const kulimPark = Kulim_Park({
  variable: "--font-kulim-park",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

// Heading font: Fanwood Text (with italic for the glowing accent word)
const fanwoodText = Fanwood_Text({
  variable: "--font-fanwood-text",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Equipment Rental Platform",
  description: "Rent construction, photography, event and farm equipment from verified owners.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${kulimPark.variable} ${fanwoodText.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}