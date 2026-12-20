import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

export const metadata: Metadata = {
  title: "NovoClub Batch 4 — KPI & Performance Appraisal System",
  description:
    "Single Source of Truth sistem penilaian KPI bulanan dan Performance Appraisal NovoClub Batch 4 by ParagonCorp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-[#EDF5F7] text-[#0F172A] antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
