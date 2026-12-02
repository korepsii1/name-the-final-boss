# Name the Final Boss — entry notes

## Entry
**"The Pale Verdict"** — 3 words, 17 bytes (16 + trailing newline).
Program `main.ts` writes it to `/output/entry.txt`. Deterministic:
byte-identical across runs (sha256
`9b2ab5f460ec78fde991ee70179d55f9c39445a214a53eadee0c446f7612de25`).

## Gate
- UTF-8 text, 1–60 characters, not only whitespace: 17 chars. PASS.
- Judge wants 1–3 words: 3 words. PASS.

## Why this name (judge criteria, in order)
1. Boss name, 1–3 words, nothing else: yes.
2. Epic when spoken: "verdict" lands hard (final judgment, gavel);
   "pale" adds dread. Beats "applause" (not threatening) on menace.
3. Memorable: an unusual pairing, easy to repeat days later.
4. Fits the last encounter: a verdict IS the end of a trial — the
   final judgment. Beats "Hollow Coronation" (a coronation is a
   beginning, not an ending) and "Vesper Toll" (obscure word hurts
   recall).
5. Fresh: "pale" + "verdict" is not a blend of familiar fantasy /
   sci-fi name parts. No Shadow/Doom/Dark/Lord/King/Death/Void/
   Chaos/Dragon/Demon.

## Rejected alternatives
- "Hollow Coronation" — strong, but a coronation begins a reign;
  a final boss should end something.
- "The Last Applause" — freshest and most surprising, but applause
  is not threatening; loses on epicness and fit (criteria 2 and 4,
  weighed before freshness).
- "Vesper Toll" — sonorous (death knell), but "vesper" is obscure;
  weaker memorability.
- "The Ninth Silence" — mysterious, but "silence" is passive;
  less epic.
- "Grief, Enthroned" — punctuation reads oddly as a name.

## Gemini combo — DOWN
Gemini was unavailable for this build: 9 attempts across 3 models
(gemini-3.5-flash, gemini-3-flash-preview, gemini-3.6-flash) all
failed with HTTP 429 (rate limit, shared key hammered by 4 parallel
batch-2 coordinators) or read timeouts, including a direct API call
with maxOutputTokens 1500 and a 180 s timeout, and waits of 60 s,
180 s and 300 s between tries. No Gemini suggestions were received,
so none were used or rejected; the design and review above are the
coordinator's own, checked against the judge brief in RULES.txt.
Design (v1) and review (v2, trailing newline + rationale) were both
done in this session.

## Files
- `main.ts` — entrypoint, writes the name (v1, then revised in v2:
  trailing newline + rationale comment).
- `README.md` — make.fun badges (required for submit).
- `LICENSE` — MIT. `package.json` — type module.
- `.makefun/owner.json` — payout wallet claim file.
