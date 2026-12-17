"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getStreak } from "@/lib/progress";
import { FlameIcon, SettingsIcon } from "./Icons";

export default function Header({ title, subtitle }) {
  const [now] = useState(() => new Date());
  const [streak, setStreak] = useState(null);

  useEffect(() => {
    let active = true;

    getStreak()
      .then((value) => {
        if (active) setStreak(value);
      })
      .catch((error) => console.error("Failed to load streak:", error));

    return () => {
      active = false;
    };
  }, []);

  const hour = now.getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const today = now.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const days = streak?.currentStreak ?? 0;

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur sm:px-6 lg:px-10 lg:py-4">
      <div className="min-w-0">
        <p className="truncate text-sm text-slate-500">{subtitle ?? today}</p>
        <h1 className="text-ink mt-0.5 truncate text-xl font-bold tracking-tight">
          {title ?? `${greeting} 👋`}
        </h1>
      </div>

      <div className="flex items-center gap-2">
        <Link
          href="/progress"
          aria-label={`${days} day streak`}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold ${
            days > 0
              ? "bg-accent-100 text-accent-700"
              : "bg-slate-100 text-slate-500"
          }`}
        >
          <FlameIcon className="h-4 w-4" />
          {days}
        </Link>

        <Link
          href="/settings"
          aria-label="Settings"
          className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 lg:hidden"
        >
          <SettingsIcon className="h-5 w-5" />
        </Link>
      </div>
    </header>
  );
}
