// One Funny Line — make.fun entry
// https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a
//
// THE LINE (written to <outputDir>/entry.txt):
//   My passport photo looks so guilty that customs officers in three
//   countries have asked me if I'm sure I didn't do it.
//
// WHY THIS LINE:
//   - Funny on its own, no setup, picture or prior context needed: the
//     passport photo is a universal, relatable setup, and the payoff
//     escalates it — not one officer, three countries, all doubting you.
//   - The twist lands in the last clause: the photo is not just bad, it
//     is incriminating, and the narrator is the butt of the joke.
//   - Fresh angle: no gym, no smart speaker, no appliance, no work-life
//     redefinition — a travel-document joke with a specific number
//     (three countries) no other hunter would plausibly type verbatim.
//   - Tight wording: every word earns its place; it reads cleanly in one
//     pass and out loud, with the rhythm landing on "didn't do it".
//   - Holds up on a second read: the joke is the escalation itself, not
//     a one-off pun that dies once you have seen it.
//
// CANDIDATES CONSIDERED AND REJECTED:
//   1. "I got excused from jury duty in 40 seconds, which is still the
//      fastest anyone has ever decided I'm not trustworthy."
//      Rejected: strong twist, but the "excused = untrustworthy"
//      redefinition uses the same mechanism as the sibling entry's
//      work-life-balance redefinition — keep the angle distinct.
//   2. "I built my IKEA bookshelf in 6 hours and it only wobbles in
//      three directions, which the manual calls 'Scandinavian character.'"
//      Rejected: IKEA-assembly jokes are well worn; the punchline is a
//      brand pun rather than a fresh turn.
//   3. "The hotel charged me $18 for a bottle of water, then left a
//      Bible in the drawer in case I wanted to pray about it."
//      Rejected: two jokes fighting in one line — the Bible kicker
//      undercuts the price setup instead of paying it off.
//   4. "The self-checkout accused me of stealing my own bananas, so now
//      I have a criminal record and a smoothie."
//      Rejected: self-checkout theft jokes are a crowded format, and
//      "criminal record and a smoothie" is random rather than a payoff.
//   5. "My landlord raised the rent $200 and called it 'market rate',
//      as if the market personally came over and measured my kitchen."
//      Rejected: solid setup, but the punchline explains the joke
//      ("as if...") instead of letting the twist land on its own.
//
// The line is original, written for this entry, not a quote and not a
// house anchor/rung text.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single funny line this entry submits. Pure ASCII, one line.
const LINE =
  "My passport photo looks so guilty that customs officers in three countries have asked me if I'm sure I didn't do it.";

// Self-check gate: the entry must be valid UTF-8 text of 1-200
// characters, a single line, not only whitespace, with no trailing
// newline. Anything failing the gate aborts with a non-zero exit
// instead of writing a bad entry.
function checkLine(line: string): void {
  // Valid UTF-8: no lone surrogates (a lone surrogate cannot encode).
  for (let i = 0; i < line.length; i++) {
    const code = line.charCodeAt(i);
    if (code >= 0xd800 && code <= 0xdbff) {
      const next = line.charCodeAt(i + 1);
      if (!(next >= 0xdc00 && next <= 0xdfff)) {
        throw new Error("gate: line contains a lone surrogate (not valid UTF-8)");
      }
    } else if (code >= 0xdc00 && code <= 0xdfff) {
      throw new Error("gate: line contains a lone surrogate (not valid UTF-8)");
    }
  }
  // Character count in code points (matches the gate's 1-200 range).
  const length = [...line].length;
  if (length < 1 || length > 200) {
    throw new Error(`gate: line is ${length} characters, must be 1-200`);
  }
  // Single line: no newline or carriage return anywhere.
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: line must be a single line");
  }
  // Not only whitespace.
  if (line.trim().length === 0) {
    throw new Error("gate: line must not be only whitespace");
  }
  // No invisible control characters (tabs, zero-width marks, etc.) that
  // would make the line read differently than it looks.
  for (const ch of line) {
    const code = ch.codePointAt(0) as number;
    if ((code < 0x20 && ch !== " ") || code === 0x7f || (code >= 0x200b && code <= 0x200f)) {
      throw new Error("gate: line contains an invisible control character");
    }
  }
}

function main(): void {
  const outputDir = process.argv[2] ?? "/output";
  checkLine(LINE);
  mkdirSync(outputDir, { recursive: true });
  const outPath = join(outputDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  // Round-trip check: what was written must be byte-exact what we gated.
  const written = readFileSync(outPath, "utf8");
  if (written !== LINE) {
    throw new Error("gate: written entry.txt does not match the gated line");
  }
}

main();
