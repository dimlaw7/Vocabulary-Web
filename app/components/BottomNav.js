"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TAB_ITEMS, isActive } from "./navItems";

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      <ul className="mx-auto flex max-w-md items-end justify-around px-2">
        {TAB_ITEMS.map((item) => {
          if (item.center) {
            return (
              <li key={item.href} className="flex w-16 justify-center">
                <Link
                  href={item.href}
                  aria-label={item.label}
                  className="bg-brand-600 shadow-brand-900/25 -mt-5 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg transition active:scale-95"
                >
                  <item.Icon className="h-6 w-6" />
                </Link>
              </li>
            );
          }

          const active = isActive(pathname, item);

          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium ${
                  active ? "text-brand-700" : "text-slate-500"
                }`}
              >
                <item.Icon className="h-5 w-5" />
                {item.tabLabel || item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
