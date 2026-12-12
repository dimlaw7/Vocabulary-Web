"use client";

import { useEffect, useState } from "react";
import {
  getSettings,
  saveSettings,
  resetSettings,
  LIMITS,
} from "../../lib/settings";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const STRICTNESS_CHOICES = [
  {
    value: "strict",
    label: "Strict",
    description: "Exact spelling only. A single wrong letter counts as a miss.",
  },
  {
    value: "normal",
    label: "Normal",
    description:
      "Forgives one slip in longer words (two in very long ones), and shows the correct spelling.",
  },
  {
    value: "lenient",
    label: "Lenient",
    description:
      "Forgives more slips, including in shorter words. Good for beginners.",
  },
];

const dayStartLabel = (hour) =>
  hour === 0 ? "Midnight (12:00 AM)" : `${hour}:00 AM`;

function Section({ title, description, children }) {
  return (
    <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
      <h3 className="font-bold">{title}</h3>
      {description && (
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      )}
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  );
}

function NumberField({ label, hint, name, value, range, onChange }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        type="number"
        name={name}
        min={range[0]}
        max={range[1]}
        value={value}
        onChange={onChange}
        className="w-32 rounded-lg border border-[#CBD5E1] px-4 py-3 outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-blue-50"
      />
      <p className="mt-2 text-xs text-slate-500">
        {hint} ({range[0]} to {range[1]})
      </p>
    </div>
  );
}

export default function SettingsPage() {
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function load() {
      setForm(await getSettings());
    }

    load();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setMessage("");
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSave() {
    setSaving(true);

    try {
      // saveSettings clamps and validates, then we show what was really saved
      const saved = await saveSettings(form);
      setForm(saved);
      setMessage("Settings saved.");
    } finally {
      setSaving(false);
    }
  }

  async function handleReset() {
    const defaults = await resetSettings();
    setForm(defaults);
    setMessage("Settings reset to defaults.");
  }

  if (!form) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8FAFC]">
        <p className="text-sm text-slate-500">Loading settings...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#172554]">
      <div className="flex min-h-screen">
        <Sidebar />

        <section className="flex-1">
          <Header title="Settings" subtitle="Tune how you practice" />

          <div className="mx-auto max-w-3xl space-y-6 px-6 py-8 lg:px-10">
            <Section
              title="Daily practice"
              description="Pace your learning so reviews never pile up."
            >
              <NumberField
                label="New words per day"
                name="newWordsPerDay"
                value={form.newWordsPerDay}
                range={LIMITS.newWordsPerDay}
                onChange={handleChange}
                hint="How many never-seen words are introduced each day"
              />

              <NumberField
                label="Daily goal"
                name="dailyGoal"
                value={form.dailyGoal}
                range={LIMITS.dailyGoal}
                onChange={handleChange}
                hint="Reviews to complete each day; shown on your Progress page"
              />
            </Section>

            <Section
              title="Answer checking"
              description="How forgiving typed answers should be."
            >
              <div className="space-y-3">
                {STRICTNESS_CHOICES.map((choice) => (
                  <label
                    key={choice.value}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 ${
                      form.typoStrictness === choice.value
                        ? "border-[#2563EB] bg-[#EFF6FF]"
                        : "border-[#E2E8F0] hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="typoStrictness"
                      value={choice.value}
                      checked={form.typoStrictness === choice.value}
                      onChange={handleChange}
                      className="mt-1 accent-[#2563EB]"
                    />
                    <div>
                      <p className="font-semibold">{choice.label}</p>
                      <p className="mt-0.5 text-sm text-slate-500">
                        {choice.description}
                      </p>
                    </div>
                  </label>
                ))}
              </div>

              <p className="text-xs text-slate-500">
                Wrong word forms (like a noun instead of an adjective) always
                get a gentle retry, whatever you pick here.
              </p>
            </Section>

            <Section
              title="Day starts at"
              description="Reviews become due, and your streak rolls over, at this hour. Set it after midnight if you often study late."
            >
              <div>
                <label
                  htmlFor="dayStartHour"
                  className="mb-2 block text-sm font-medium"
                >
                  New day begins
                </label>
                <select
                  id="dayStartHour"
                  name="dayStartHour"
                  value={form.dayStartHour}
                  onChange={handleChange}
                  className="rounded-lg border border-[#CBD5E1] px-4 py-3 outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-blue-50"
                >
                  {Array.from(
                    { length: LIMITS.dayStartHour[1] + 1 },
                    (_, hour) => (
                      <option key={hour} value={hour}>
                        {dayStartLabel(hour)}
                      </option>
                    ),
                  )}
                </select>
                <p className="mt-2 text-xs text-slate-500">
                  Applies to words you review from now on. Existing due dates
                  keep their current time.
                </p>
              </div>
            </Section>

            <div className="flex items-center gap-4">
              <button
                onClick={handleSave}
                disabled={saving}
                className="rounded-xl bg-[#2563EB] px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save settings"}
              </button>

              <button
                onClick={handleReset}
                className="text-sm font-medium text-slate-500 hover:text-[#2563EB]"
              >
                Reset to defaults
              </button>

              {message && (
                <p className="text-sm font-medium text-emerald-600">
                  {message}
                </p>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
