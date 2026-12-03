// The Alarm Clock's Funniest Excuse — the clock speaks for itself.
// The joke flips the blame: the clock did its job at seven, and the owner
// talked it down to nine like a haggler at a market. No snooze button, no
// dead battery, no "I forgot" — the clock has a personality and a grievance.
// Delivery: the clock, calm and slightly insulted, reporting a negotiation.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const excuse = "I went off at seven. You negotiated me down to nine.";

function countChars(text: string): number {
  return [...text].length;
}

// The gate wants 1-100 characters of UTF-8 text, one line, not only
// white space. The judge brief wants the excuse itself, spoken by the
// clock, for failing to wake its owner — fresh material, not the obvious
// snooze or oversleep version, with the punch inside the cap.
function isAlarmExcuse(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 100) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n")) return false;
  if (text.trim() !== text) return false;
  if (text.includes("  ")) return false;
  if (!text.trimEnd().endsWith(".")) return false;
  // The clock speaks in the first person, about its own ringing.
  if (!/^I went off/i.test(text)) return false;
  // The owner, not the clock, is the reason for the missed wake-up.
  if (!/You negotiated me down to nine/i.test(text)) return false;
  // Fresh: no snooze button, no dead battery, no oversleeping clock.
  if (/snooze|battery|overslept|forgot/i.test(text)) return false;
  // The punch needs its setup: exactly two short sentences — the ring,
  // then the negotiation that undid it.
  const sentences = text.split(/[.!?]/).filter((part) => part.trim().length > 0).length;
  if (sentences !== 2) return false;
  return true;
}

function main(): void {
  if (!isAlarmExcuse(excuse)) {
    throw new Error(
      `alarm excuse must be one line of 1-100 characters, got ${countChars(excuse)} chars`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  const destination = join(targetDir, "entry.txt");
  writeFileSync(destination, excuse, { encoding: "utf8", mode: 0o644 });
}

main();
