import type { Metadata, Viewport } from "next";
import { NavShell } from "@/components/nav/NavShell";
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
        <NavShell>{children}</NavShell>
      </body>
    </html>
  );
}
