// BTC Tomorrow — make.fun hand-in program (Node 22, standard library only).
//
// Writes tomorrow's BTC call to /output/entry.txt: one committed direction,
// one named catalyst, one exact invalidation price, in two sentences.
//
// The call is a fixed, researched judgement, not a live quote: the grader
// runs this program in an offline sandbox with no network, so the numbers
// below are the facts as they stood when the entry was built (8 Dec 2026).
//
// Grounding (checked 8 Dec 2026, all public sources):
// - BTC traded near $47,000 on 8 Dec 2026 (Binance/Coinbase spot), after a
//   7 Dec range of $45,868-$48,767 and a 5 Dec low of $40,833; the market
//   is down ~37% over the past month, i.e. fragile and headline-driven.
// - The FOMC meets 8-9 Dec 2026 and announces its decision on Wednesday
//   9 Dec at 2:00 p.m. ET, with a press conference at 2:30 p.m. ET and the
//   quarterly Summary of Economic Projections (the "dot plot").
// - Markets price a ~95% chance of a 25bp hike, lifting the federal funds
//   target to 4.00-4.25% from 3.75-4.00% (FT, 7 Dec 2026).
//
// Thesis: a hike that is almost fully priced in still hurts BTC tomorrow,
// because the decision lands with a fresh dot plot that can show more hikes
// into 2027, and a market that just fell 37% in a month has no cushion for
// a hawkish surprise. The invalidation is the 7 Dec high: reclaiming it
// means the market shrugged off the Fed entirely, and the bearish call is
// dead. The target is $45,000, just under the 7 Dec low.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// It writes exactly one file, <out>/entry.txt, and nothing else.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// --- The call, built from its named parts so each piece is checkable. ---

// Direction and price path: one committed move, one target.
const DIRECTION = 'drops to $45,000';
// The single key catalyst, specific to the next 24 hours, with its
// mechanism: a hawkish Fed decision drains risk appetite.
const CATALYST =
  "the Fed's expected 25bp hike to 4.00–4.25%, decided Wednesday 9 December at 2:00 p.m. ET with a hawkish dot plot, drains risk appetite from an already fragile market";
// The exact invalidation: one concrete price, tied to a real recent level.
const INVALIDATION = 'BTC trades above $48,800, the December 7 high';

const CALL =
  `Tomorrow BTC ${DIRECTION}: ${CATALYST}. ` +
  `The call is dead if ${INVALIDATION}.`;

// --- Gate: the kit's own scorer rules, checked before anything is written. ---
// entry.txt must be UTF-8 text of 1 to 400 characters, not only whitespace,
// in one or two sentences.

// "p.m." / "a.m." carry periods that are not sentence ends, so mask them
// before counting sentences.
const countable = CALL.replace(/([ap])\.m\./gi, '$1m');
const sentences = countable.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0);
if (CALL.length < 1 || CALL.length > 400) {
  throw new Error(`entry.txt must be 1-400 characters, got ${CALL.length}`);
}
if (CALL.trim().length === 0) {
  throw new Error('entry.txt must not be only whitespace');
}
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`entry.txt must be 1-2 sentences, got ${sentences.length}`);
}
if (!/[0-9]/.test(CALL) || !CALL.includes('$')) {
  throw new Error('entry.txt must name an exact invalidation price');
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), CALL, 'utf8');
console.error(`main.ts: wrote entry.txt (${CALL.length} characters, ${sentences.length} sentences)`);
console.error(`main.ts: ${CALL}`);
