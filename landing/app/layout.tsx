import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tele-Sehha — Intelligent Post-Operative Telemonitoring",
  description:
    "Tele-Sehha is a multi-hospital, multi-specialty SaaS platform for intelligent post-operative patient monitoring. Recovery, Monitored. Risks, Prevented.",
  keywords: [
    "telehealth",
    "telemedicine",
    "post-operative monitoring",
    "SaaS",
    "hospital",
    "digital health",
    "patient monitoring",
  ],
  openGraph: {
    title: "Tele-Sehha — Intelligent Post-Operative Telemonitoring",
    description:
      "Multi-hospital, multi-specialty SaaS platform for intelligent post-operative patient monitoring.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
