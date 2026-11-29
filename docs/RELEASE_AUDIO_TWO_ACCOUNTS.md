# DutchTap: use two ElevenLabs Starter accounts for the November 2026 audio release

## Your available credits (screenshots, 29 November 2026)

- **Account A:** 0 used / 40,000; **40,000 credits remaining**, renews December 29.
- **Account B:** 30,670 used / 40,000; **9,330 credits remaining**, cancels December 1.
- Total shown: **49,330 credits**. The release plan has **1,794 missing unique recordings / 37,053 characters**. Actual provider credits depend on the chosen model, voice pricing and retry charges; the script limits *characters*, not provider-billed credits.

The default safe split for the 1-credit-per-character `eleven_multilingual_v2` model is **8,000 characters on Account B first** and **up to 30,000 on Account A**. This leaves buffers of about 1,330 credits on B and 10,000 credits on A before any unexpected fees. You may instead use `eleven_flash_v2_5` (normally discounted per API character), but check pronunciation quality before committing. Do not mix voices/models between batches: old and new DutchTap recordings should sound consistent.

## One-time secure local setup

Use the repository's `feature/dutchnova-250-words-past-ui` branch on your own PC. The code **cannot** operate on screenshots of your subscription balances; an API key is required for each account.

In each ElevenLabs dashboard create a new, restricted API key with **Text-to-Speech** permission. Add the values to **`.env.local` on your PC** (ignored by Git). Do **not** paste these keys into ChatGPT, GitHub issues, commit them, or upload the env file.

```dotenv
ELEVENLABS_API_KEY=your_current_account_api_key
ELEVENLABS_VOICE_ID=your_preferred_Dutch_voice_id
ELEVENLABS_MODEL_ID=eleven_multilingual_v2
```

When account B is completed, replace only `ELEVENLABS_API_KEY` with the second account's key and use `--account a`. The labels `b` and `a` identify separate credit budgets and checkpoints; they do not require separately named environment variables. You may instead configure `ELEVENLABS_API_KEY_B` and `ELEVENLABS_API_KEY_A` together, but it is optional.

Choose one **native-sounding Belgian Dutch** voice in ElevenLabs' voice library and confirm that **both accounts can use the same voice ID**. An American-accented Dutch voice is not suitable for this learning app. The recording script does not read passwords.

## Plan, sample, and generate

```bash
npm ci
npm run audio:release:plan
npm run audio:release:two             # read-only planned split
npm run audio:release:two -- --account b --sample 3 --apply
```

Listen to the three samples under `audio-generated/*.mp3`. Check natural Belgian pronunciation (de/het, ge/gij avoided in text where possible, intonation, consonants). If quality is poor, **stop and fix the voice/model before the paid full batch**. Do not delete the checkpoint state unless investigating its exact content first.

Once the samples are approved:

```bash
npm run audio:release:two -- --account b --apply
npm run audio:release:two -- --account a --apply
npm run audio:release:two             # confirm pending = 0 before publication
```

The runner uses only **release-specific** missing texts, never re-records already indexed strings, verifies the content hash of saved MP3s, binds each account label to its API key fingerprint locally, and stops on a failed paid request **without automatically retrying a possibly charged POST**. Each account is capped by its configured character allowance. Account B is deliberately used first because it expires sooner.

If you have more or fewer credits than the screenshots show by the time you run these commands, **change limits explicitly** using `--budget-b 7000 --budget-a 31000`, but ensure each account has the needed provider credits. Any model/voice changes should be carefully audited before continuing: changing voice in mid-campaign is intentionally blocked for previously generated clips.

## After recording

Generation is **not** the same as deployment. Listen to a sample of each batch. Run the existing install and Cloudflare R2 publishing scripts using your real, configured rclone remote. Do **not** install unreviewed content or overwrite the 600 existing flashcard MP3s. The exact old → new corrections are tracked in `data/editorial/audio-regeneration-manifest.json`.

```bash
node scripts/install-learning-audio.mjs
node scripts/install-learning-audio.mjs --apply --r2-remote <YOUR_R2_BUCKET_ROOT>
node scripts/publish-dutch-audio-r2.mjs --remote <YOUR_R2_BUCKET_ROOT>/utterances --apply
node scripts/audit-cloudflare-audio.mjs --remote <YOUR_R2_BUCKET_ROOT>
npm run audio:retakes
```

Then commit **only the updated `data/audio-index.json`** (not keys or any MP3s), open a PR review, and run the complete browser tests before merging/deploying.

**Important:** The two-account runner does not have access to your account dashboard itself and cannot verify voice entitlement or live credit balances. A screenshot is enough to confirm the arithmetic, but not enough to charge or produce recordings. No paid request occurs until you run `--apply` on a machine configured with the respective API key(s).
