import React from "react";
import Link from "next/link";

export default function RecentWords({ data }) {
  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
        <div>
          <h3 className="font-bold">Recent words</h3>
          <p className="mt-1 text-sm text-slate-500">
            Words you recently added
          </p>
        </div>

        <Link href="/words" className="text-brand-600 text-sm font-semibold">
          View all
        </Link>
      </div>

      {data.recentWords.length === 0 ? (
        <div className="px-6 py-10 text-center">
          <p className="text-sm text-slate-500">
            You haven&apos;t added any words yet.
          </p>

          <Link
            href="/add-word"
            className="text-brand-600 mt-3 inline-block text-sm font-semibold"
          >
            Add your first word →
          </Link>
        </div>
      ) : (
        <div className="divide-y divide-slate-200">
          {data.recentWords.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between px-6 py-4"
            >
              <div>
                <p className="font-semibold">{item.word}</p>

                <p className="mt-1 text-sm text-slate-500">{item.definition}</p>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  item.repetitions > 0
                    ? "bg-emerald-50 text-emerald-600"
                    : "bg-brand-50 text-brand-600"
                }`}
              >
                {item.repetitions > 0 ? "Learning" : "New"}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
