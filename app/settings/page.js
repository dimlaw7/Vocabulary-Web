"use client";

import { useEffect, useState } from "react";
import {
  getSettings,
  saveSettings,
  resetSettings,
  LIMITS,
} from "@/lib/settings";
import { downloadBackup, restoreBackup } from "@/lib/backup";
import AppShell from "../components/AppShell";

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

const inputClass =
  "rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-50";

// lastBackupAt is managed by the backup button, not the form
function splitSettings(settings) {
  const rest = { ...settings };
  delete rest.lastBackupAt;
  return { rest, lastBackupAt: settings.lastBackupAt };
}

function Section({ id, title, description, children }) {
  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6"
    >
      <h2 className="text-ink text-lg font-bold">{title}</h2>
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
      <label htmlFor={name} className="text-ink mb-2 block text-sm font-medium">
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
        className={`w-32 ${inputClass}`}
      />
      <p className="mt-2 text-xs text-slate-500">
        {hint} ({range[0]} to {range[1]})
      </p>
    </div>
  );
}

export default function SettingsPage() {
  const [form, setForm] = useState(null);
  const [lastBackupAt, setLastBackupAt] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [dataMessage, setDataMessage] = useState(null); // { type, text }

  useEffect(() => {
    async function load() {
      const { rest, lastBackupAt: backupAt } = splitSettings(
        await getSettings(),
      );
      setForm(rest);
      setLastBackupAt(backupAt);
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
      const saved = await saveSettings(form);
      setForm(splitSettings(saved).rest);
      setMessage("Settings saved.");
    } finally {
      setSaving(false);
    }
  }

  async function handleReset() {
    await resetSettings();
    const { rest, lastBackupAt: backupAt } = splitSettings(await getSettings());

    setForm(rest);
    setLastBackupAt(backupAt);
    setMessage("Settings reset to defaults.");
  }

  async function handleDownload() {
    try {
      const result = await downloadBackup();

      setLastBackupAt(result.exportedAt);
      setDataMessage({
        type: "success",
        text: `Backup downloaded: ${result.words} words, ${result.reviews} reviews.`,
      });
    } catch (error) {
      setDataMessage({ type: "error", text: error.message });
    }
  }

  async function handleRestore(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const confirmed = window.confirm(
      "Restoring replaces ALL words, reviews and settings currently saved in this browser. Continue?",
    );
    if (!confirmed) return;

    try {
      const result = await restoreBackup(file);
      const { rest, lastBackupAt: backupAt } = splitSettings(
        await getSettings(),
      );

      setForm(rest);
      setLastBackupAt(backupAt);
      setDataMessage({
        type: "success",
        text: `Restored ${result.words} words and ${result.reviews} reviews.`,
      });
    } catch (error) {
      setDataMessage({ type: "error", text: error.message });
    }
  }

  if (!form) {
    return (
      <AppShell title="Settings" subtitle="Tune how you practice">
        <div className="h-96 animate-pulse rounded-2xl bg-slate-200" />
      </AppShell>
    );
  }

  return (
    <AppShell title="Settings" subtitle="Tune how you practice">
      <div className="mx-auto max-w-3xl space-y-6">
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
            hint="Reviews to complete each day, shown on your dashboard"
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
                    ? "border-brand-600 bg-brand-50"
                    : "border-slate-200 hover:bg-slate-50"
                }`}
              >
                <input
                  type="radio"
                  name="typoStrictness"
                  value={choice.value}
                  checked={form.typoStrictness === choice.value}
                  onChange={handleChange}
                  className="accent-brand-600 mt-1"
                />
                <div>
                  <p className="text-ink font-semibold">{choice.label}</p>
                  <p className="mt-0.5 text-sm text-slate-500">
                    {choice.description}
                  </p>
                </div>
              </label>
            ))}
          </div>

          <p className="text-xs text-slate-500">
            Wrong word forms (like a noun instead of an adjective) always get a
            gentle retry, whatever you pick here.
          </p>
        </Section>

        <Section
          title="Day starts at"
          description="Reviews become due, and your streak rolls over, at this hour. Set it after midnight if you often study late."
        >
          <div>
            <label
              htmlFor="dayStartHour"
              className="text-ink mb-2 block text-sm font-medium"
            >
              New day begins
            </label>
            <select
              id="dayStartHour"
              name="dayStartHour"
              value={form.dayStartHour}
              onChange={handleChange}
              className={inputClass}
            >
              {Array.from({ length: LIMITS.dayStartHour[1] + 1 }, (_, hour) => (
                <option key={hour} value={hour}>
                  {dayStartLabel(hour)}
                </option>
              ))}
            </select>
            <p className="mt-2 text-xs text-slate-500">
              Applies to words you review from now on. Existing due dates keep
              their current time.
            </p>
          </div>
        </Section>

        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={handleSave}
            disabled={saving}
            className="bg-brand-600 hover:bg-brand-700 rounded-full px-7 py-3 font-semibold text-white transition disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save settings"}
          </button>

          <button
            onClick={handleReset}
            className="hover:text-brand-700 text-sm font-medium text-slate-500"
          >
            Reset to defaults
          </button>

          {message && (
            <p role="status" className="text-brand-700 text-sm font-medium">
              {message}
            </p>
          )}
        </div>

        <Section
          id="backup"
          title="Your data"
          description="Your words live only in this browser. Clearing site data, or switching browser or device, would remove them. A backup file protects you."
        >
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleDownload}
              className="bg-ink hover:bg-brand-900 rounded-full px-6 py-3 text-sm font-semibold text-white transition"
            >
              Download backup
            </button>

            <label className="text-ink hover:border-brand-400 cursor-pointer rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold transition">
              Restore from backup
              <input
                type="file"
                accept="application/json,.json"
                onChange={handleRestore}
                className="sr-only"
              />
            </label>
          </div>

          <p className="text-xs text-slate-500">
            Last backup:{" "}
            {lastBackupAt ? new Date(lastBackupAt).toLocaleString() : "never"}.
            Restoring replaces everything currently saved here.
          </p>

          {dataMessage && (
            <p
              role="status"
              className={`text-sm font-medium ${
                dataMessage.type === "success"
                  ? "text-brand-700"
                  : "text-red-600"
              }`}
            >
              {dataMessage.text}
            </p>
          )}
        </Section>
      </div>
    </AppShell>
  );
}
