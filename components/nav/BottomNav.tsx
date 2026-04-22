"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Mapa", icon: "🗺️" },
  { href: "/review", label: "Review", icon: "🔁" },
  { href: "/profile", label: "Profil", icon: "👤" },
] as const;

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      className="fixed bottom-0 inset-x-0 bg-[var(--color-surface)] border-t border-slate-700 sm:hidden z-20"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="flex">
        {items.map((i) => {
          const active = pathname === i.href;
          return (
            <li key={i.href} className="flex-1">
              <Link
                href={i.href}
                className={`flex flex-col items-center justify-center py-3 text-xs ${
                  active ? "text-[var(--color-accent)]" : "text-slate-400"
                }`}
              >
                <span className="text-xl">{i.icon}</span>
                <span className="mt-1">{i.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
