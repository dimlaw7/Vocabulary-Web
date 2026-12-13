import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = "app";

// [from, to]: matched case-insensitively, so "bg-[#2563EB]" becomes "bg-brand-600"
const REPLACEMENTS = [
  ["-[#2563EB]", "-brand-600"],
  ["-[#172554]", "-ink"],
  ["-[#0F1C40]", "-brand-900"],
  ["-[#EFF6FF]", "-brand-50"],
  ["-[#DBEAFE]", "-brand-100"],
  ["-[#F8FAFC]", "-slate-50"],
  ["-[#E2E8F0]", "-slate-200"],
  ["-[#CBD5E1]", "-slate-300"],
  ["-[#10B981]", "-brand-500"],
  ["blue-", "brand-"],
];

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? walk(full) : [full];
    }),
  );
  return files.flat();
}

const files = (await walk(ROOT)).filter((f) => f.endsWith(".js"));
let changed = 0;

for (const file of files) {
  const original = await readFile(file, "utf8");
  let updated = original;

  for (const [from, to] of REPLACEMENTS) {
    updated = updated.replace(new RegExp(escape(from), "gi"), to);
  }

  if (updated !== original) {
    await writeFile(file, updated);
    changed++;
    console.log("updated", file);
  }
}

console.log(`Done. ${changed} file(s) changed.`);
