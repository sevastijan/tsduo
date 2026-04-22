"use client";

import { usePathname } from "next/navigation";
import { TopNav } from "./TopNav";
import { BottomNav } from "./BottomNav";

export function NavShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isImmersive =
    pathname.startsWith("/lesson") ||
    pathname.startsWith("/boss") ||
    /\/t\/[^/]+\/(lesson|boss)\//.test(pathname);

  if (isImmersive) {
    return <div className="flex-1">{children}</div>;
  }

  return (
    <>
      <TopNav />
      <div className="flex-1 pb-20 sm:pb-0">{children}</div>
      <BottomNav />
    </>
  );
}
