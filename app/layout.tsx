import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GMB Optimizer – Rank Higher in Local Search",
  description: "Analyze your Google My Business profile, get optimization suggestions, track local rankings, and monitor competitors — all in one dashboard."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="cf35a4e1-9b6d-46a7-b7bb-cdf02332a2ee"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
