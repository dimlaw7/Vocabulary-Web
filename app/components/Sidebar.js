"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import LeafIcon from "@/public/icon-leaf.png";
import { HomeIcon, PlusIcon } from "./Icons";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: <HomeIcon className="h-5 w-5" /> },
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
  const active =
    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

  return (
    <Link
      href={item.href}
      className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm ${
        active
          ? "bg-[#EFF6FF] font-semibold text-[#2563EB]"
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
    <aside className="hidden w-64 border-r border-[#E2E8F0] px-5 py-6 shadow-md lg:flex lg:flex-col">
      <Link
        href="/"
        className="flex items-center gap-2 px-3 text-lg font-bold tracking-tight"
      >
        <Image src={LeafIcon} alt="LexiMind" className="h-8 w-8" /> LexiMind
      </Link>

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
