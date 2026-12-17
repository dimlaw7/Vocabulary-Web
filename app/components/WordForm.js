"use client";

import { useState } from "react";
import Link from "next/link";
import { PARTS_OF_SPEECH, FORM_FIELDS } from "@/lib/partsOfSpeech";

const EMPTY = {
  word: "",
  definition: "",
  example: "",
  pronunciation: "",
  language: "English",
  part_of_speech: "",
  forms: {},
};

const LANGUAGES = [
  "English",
  "Yoruba",
  "Igbo",
  "Hausa",
  "French",
  "Spanish",
  "Other",
];

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-ink outline-none transition placeholder:text-slate-400 focus:border-brand-600 focus:ring-4 focus:ring-brand-50";

function Field({ id, label, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="text-ink mb-2 block text-sm font-medium">
        {label}
      </label>
      {children}
      {hint && <p className="mt-2 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

export default function WordForm({
  initial,
  submitLabel,
  onSubmit,
  resetOnSuccess = false,
  cancelHref,
  autoFocus = false,
}) {
  const [form, setForm] = useState({ ...EMPTY, ...initial });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleFormsChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      forms: { ...current.forms, [name]: value },
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.word.trim() || !form.definition.trim()) {
      setError("Word and definition are required.");
      return;
    }

    setError("");
    setSaving(true);

    const cleaned = {
      ...form,
      word: form.word.trim(),
      definition: form.definition.trim(),
      example: form.example.trim(),
      pronunciation: form.pronunciation.trim(),
      forms: Object.fromEntries(
        Object.entries(form.forms)
          .filter(([, value]) => value && value.trim())
          .map(([key, value]) => [key, value.trim()]),
      ),
    };

    try {
      const ok = await onSubmit(cleaned);
      if (ok && resetOnSuccess) setForm(EMPTY);
    } finally {
      setSaving(false);
    }
  }

  const exampleMissesWord =
    form.example.trim() &&
    form.word.trim() &&
    !form.example.toLowerCase().includes(form.word.trim().toLowerCase());

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="word" label="Word">
          <input
            id="word"
            name="word"
            value={form.word}
            onChange={handleChange}
            autoFocus={autoFocus}
            autoComplete="off"
            className={inputClass}
            placeholder="e.g. diligent"
          />
        </Field>

        <Field id="part_of_speech" label="Part of speech">
          <select
            id="part_of_speech"
            name="part_of_speech"
            value={form.part_of_speech}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Select...</option>
            {PARTS_OF_SPEECH.map((pos) => (
              <option key={pos} value={pos}>
                {pos}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="definition" label="Definition">
        <textarea
          id="definition"
          name="definition"
          value={form.definition}
          onChange={handleChange}
          rows={3}
          className={inputClass}
          placeholder="What does it mean, in your own words?"
        />
      </Field>

      <Field
        id="example"
        label="Example sentence"
        hint={
          exampleMissesWord
            ? `Tip: include "${form.word.trim()}" in the example so it can be used for fill-in-the-blank practice.`
            : "Optional, but examples make practice much more effective."
        }
      >
        <textarea
          id="example"
          name="example"
          value={form.example}
          onChange={handleChange}
          rows={2}
          className={inputClass}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="pronunciation" label="Pronunciation">
          <input
            id="pronunciation"
            name="pronunciation"
            value={form.pronunciation}
            onChange={handleChange}
            className={inputClass}
            placeholder="e.g. DIL-i-jent"
          />
        </Field>

        <Field id="language" label="Language">
          <select
            id="language"
            name="language"
            value={form.language}
            onChange={handleChange}
            className={inputClass}
          >
            {LANGUAGES.map((language) => (
              <option key={language} value={language}>
                {language}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset>
        <legend className="text-ink mb-1 text-sm font-medium">
          Other forms <span className="text-slate-400">(optional)</span>
        </legend>
        <p className="mb-3 text-xs text-slate-500">
          Related forms let the app tell a spelling slip from a wrong word form.
        </p>

        <div className="grid grid-cols-2 gap-3">
          {FORM_FIELDS.filter((field) => field !== form.part_of_speech).map(
            (field) => (
              <input
                key={field}
                name={field}
                value={form.forms[field] || ""}
                onChange={handleFormsChange}
                placeholder={`${field} form`}
                aria-label={`${field} form`}
                className={inputClass}
              />
            ),
          )}
        </div>
      </fieldset>

      {error && (
        <p role="alert" className="text-sm font-medium text-red-600">
          {error}
        </p>
      )}

      <div className="flex items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="bg-brand-600 hover:bg-brand-700 rounded-full px-7 py-3 font-semibold text-white transition disabled:opacity-60"
        >
          {saving ? "Saving..." : submitLabel}
        </button>

        {cancelHref && (
          <Link
            href={cancelHref}
            className="hover:text-brand-700 text-sm font-medium text-slate-500"
          >
            Cancel
          </Link>
        )}
      </div>
    </form>
  );
}
