"use client";

import React, { useState } from "react";

export default function Header({ title, subtitle }) {
  // Lazy initializer: computed once, not on every render
  const [now] = useState(() => new Date());

  const hour = now.getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const today = now.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 shadow lg:px-10">
      <div>
        <p className="text-sm text-slate-500">{subtitle ?? today}</p>
        <h1 className="mt-1 text-xl font-bold tracking-tight">
          {title ?? `${greeting} 👋`}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Search"
          className="hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 sm:flex"
        >
          ⌕
        </button>

        <button
          type="button"
          aria-label="Toggle theme"
          className="hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 sm:flex"
        >
          ☼
        </button>

        <div className="bg-brand-100 text-brand-600 flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold">
          V
        </div>
      </div>
    </header>
  );
}
