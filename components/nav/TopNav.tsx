"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Mapa" },
  { href: "/review", label: "Review" },
  { href: "/profile", label: "Profil" },
] as const;

export function TopNav() {
  const pathname = usePathname();
  return (
    <header className="hidden sm:flex items-center justify-between px-6 py-4 border-b border-slate-700 bg-[var(--color-surface)]">
      <Link href="/" className="text-xl font-bold text-[var(--color-accent)]">
        tsduo
      </Link>
      <nav>
        <ul className="flex gap-6">
          {items.map((i) => (
            <li key={i.href}>
              <Link
                href={i.href}
                className={`text-sm ${
                  pathname === i.href ? "text-[var(--color-accent)]" : "text-slate-300"
                } hover:text-white`}
              >
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
