# DutchTap release: reviewed text and audio handoff (29 November 2026)

This branch expands DutchNova to **250 cards**, the de/het and demonstrative noun bank by **300 words**, and the present-to-simple-past game to **150 verbs**. It also introduces calendar-based review, a Today queue, dictation and clearer navigation.

## Audio change control (must follow before release)

- `data/editorial/audit-corrections.json`: the final changed sentences, child variations and Dutch prompts, under their **stable IDs**.
- `data/editorial/audio-regeneration-manifest.json`: **old text → revised text**, one row for each affected source ID. This includes duplicated Workplace variations and the repaired mixed-grammar prompt.
- `scripts/check-audio-retakes.mjs`: compares that list with `data/audio-index.json` and reports which original strings already had indexed recordings and which **new** strings need recording. It is read-only unless `--write`.
- Old MP3 files remain untouched. The app **does not play the old card.audio** for revised sentences until a correctly matching new recording is indexed.

**Read-only checks:** 

```bash
npm ci
npm run audio:retakes
node scripts/audit-all-learning-audio.mjs
npm run audio:release:plan
```

The dedicated release audio planner creates `audio-export/release-nov2026/manifest.json`, 50-utterance text files and optional SSML files with explicit 3-second breaks. It excludes already indexed exact-text recordings and prints the **actual missing clip count and character budget**. Use **this release-specific manifest** before any paid generation instead of accidentally recording unrelated old app material. The `audio:retakes` command independently verifies all edited recorded content.

The audio exporter includes:

- original and expanded DutchNova sentence and variation text;
- revised content and previously recorded texts that were corrected;
- 300 new noun singular/article and plural utterances;
- all 150 past-tense verb families, including `ik`, `hij`, `wij` and reflexive forms;
- updated spoken Dutch prompts.

Each utterance has a deterministic ID based on its exact Dutch text, so a change can **never** silently reuse a recording of the old words. The exporter de-duplicates identical utterances across multiple cards. Existing approved indexed recordings are reusable.

## Paying for recordings (not automatic)

Actual MP3 generation requires a valid ElevenLabs Dutch voice and API key, available locally as `ELEVENLABS_VOICE_ID` and `ELEVENLABS_API_KEY`; R2 publication also requires the owner's configured rclone remote. Do **not** commit credentials. None are embedded in this branch.

`scripts/record-dutch-audio-budget.mjs` is the established capped/resumable generator and installer. Verify the input manifest, review the dry run and set a deliberate per-account character allowance **before** using `--apply`. For example, with the owner's real R2 remote path:

```bash
node scripts/record-dutch-audio-budget.mjs --account release_nov2026 --budget 20000 --r2-remote '<configured-remote>/utterances'
# Only after checking credit balance, voice, budget, R2 destination, and selected utterances:
node scripts/record-dutch-audio-budget.mjs --account release_nov2026 --budget 20000 --r2-remote '<configured-remote>/utterances' --apply
```

The command may be rerun **with the same account label and same key** to resume. Never run multiple paid workers on the same campaign. Generated clips require human listening review, installation, and remote inventory validation before this work is treated as an audio-complete release.

## Release gate

1. App CI: ESLint, TypeScript, unit tests, Next build, browser tests all green.
2. The correction manifest passes `npm run audio:retakes`.
3. New and revised spoken text is audited and recorded where needed; no old audio attached to rewritten words.
4. Production R2 audio URL verification and a short mobile/desktop listening smoke test.
5. Merge PR #36 and deploy only when the above are genuinely completed. **The code branch alone is not proof of audio delivery.**

This release intentionally keeps original card IDs and earlier spaced-review progress. Previously marked **Mastered** cards without any real dated recall return for calibration instead of being falsely treated as stable for weeks.
