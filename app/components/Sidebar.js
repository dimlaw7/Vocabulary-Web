"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { HomeIcon, PlusIcon } from "./Icons";

const NAV_ITEMS = [
  {
    href: "/dashboard",
    label: "Home",
    icon: <HomeIcon className="h-5 w-5" />,
  },
  { href: "/study", label: "Learn", icon: <span>◉</span> },
  {
    href: "/add-word",
    label: "Add words",
    icon: <PlusIcon className="h-4 w-4" />,
  },
  { href: "/progress", label: "Progress", icon: <span>↗</span> },
];

const SETTINGS_ITEM = {
  href: "/settings",
  label: "Settings",
  icon: <span>⚙</span>,
};

function NavLink({ item, pathname }) {
  const active = pathname.startsWith(item.href);

  return (
    <Link
      href={item.href}
      className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm ${
        active
          ? "bg-brand-50 text-brand-700 font-semibold"
          : "font-medium text-slate-600 hover:bg-slate-50"
      }`}
    >
      {item.icon}
      {item.label}
    </Link>
  );
}

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 border-r border-slate-200 px-5 py-6 shadow-md lg:flex lg:flex-col">
      <Logo href="/dashboard" className="px-3" />

      <nav className="mt-10 space-y-1">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.href} item={item} pathname={pathname} />
        ))}
      </nav>

      <div className="mt-auto">
        <NavLink item={SETTINGS_ITEM} pathname={pathname} />
      </div>
    </aside>
  );
}
