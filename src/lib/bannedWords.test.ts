import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

// Built from parts so this file does not trip the CI grep for the same phrases.
const BANNED = [
  ["diag", "nose"],
  ["AI ", "doctor"],
  ["FDA", "[- ]approved"],
  ["HIPAA", "[- ]compliant"],
].map(([a, b]) => new RegExp(`${a}${b}`, "i"));

const ROOT = join(__dirname, "..", "..");

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return files(path);
    return /\.(tsx?|md|css)$/.test(name) && !name.endsWith("bannedWords.test.ts") ? [path] : [];
  });
}

describe("banned wording", () => {
  const targets = [
    ...files(join(ROOT, "src")),
    join(ROOT, "README.md"),
    join(ROOT, "CONTRIBUTING.md"),
    join(ROOT, "SECURITY.md"),
    join(ROOT, "AGENTS.md"),
    join(ROOT, "CHANGELOG.md"),
  ];

  it.each(targets.map((t) => [t.replace(ROOT, ""), t]))("%s has no banned wording", (_, path) => {
    const text = readFileSync(path, "utf8");
    for (const re of BANNED) expect(re.test(text), `${re} in ${path}`).toBe(false);
  });

  it("has no colour blends in src", () => {
    for (const path of files(join(ROOT, "src"))) {
      expect(/gradient/i.test(readFileSync(path, "utf8")), path).toBe(false);
    }
  });
});
