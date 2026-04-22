import type { Metadata, Viewport } from "next";
import { TopNav } from "@/components/nav/TopNav";
import { BottomNav } from "@/components/nav/BottomNav";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import "./globals.css";

export const metadata: Metadata = {
  title: "tsduo — ucz się TypeScript",
  description: "Kurs TypeScript od juniora do seniora",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0f172a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body className="min-h-[100dvh] flex flex-col">
        <ServiceWorkerRegister />
        <TopNav />
        <div className="flex-1 pb-20 sm:pb-0">{children}</div>
        <BottomNav />
      </body>
    </html>
  );
}
