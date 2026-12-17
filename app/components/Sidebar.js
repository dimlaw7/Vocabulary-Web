"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { SIDEBAR_ITEMS, SETTINGS_ITEM, isActive } from "./navItems";

function NavLink({ item, pathname }) {
  const active = isActive(pathname, item);

  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm ${
        active
          ? "bg-brand-50 text-brand-700 font-semibold"
          : "font-medium text-slate-600 hover:bg-slate-50"
      }`}
    >
      <item.Icon className="h-5 w-5" />
      {item.label}
    </Link>
  );
}

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-slate-200 bg-white px-5 py-6 lg:flex lg:flex-col">
      <Logo href="/dashboard" className="px-3" />

      <nav aria-label="Primary" className="mt-10 space-y-1">
        {SIDEBAR_ITEMS.map((item) => (
          <NavLink key={item.href} item={item} pathname={pathname} />
        ))}
      </nav>

      <div className="mt-auto">
        <NavLink item={SETTINGS_ITEM} pathname={pathname} />
      </div>
    </aside>
  );
}
