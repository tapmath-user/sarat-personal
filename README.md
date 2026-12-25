# sarat-personal

Live sites deployed to the Vercel project `sarat-personal`. Each site gets its own path.

| Path | What |
| --- | --- |
| `/` | Index of sites |
| `/otterside` | The Otterside, a music quiz night poster with live team registration |
| `/telugu` | Aksharam, a Telugu reading and speaking app (letters, guninthalu, vattulu, games with the mic, comics, poetry, proverbs) |

## Layout

- `public/<site>/` holds each site's static files (served from `/`<site>).
- `api/<site>/` holds each site's serverless functions (served from `/api/<site>/...`).
- `lib/` holds shared helpers for storage.

## Storage

- **Global Config (Edge Config)** `sarat-personal-global-config`, read through `GLOBAL_CONFIG`, holds per-site settings under one key per site (`lib/config.js`).
- **Vercel Blob** `sarat-personal-blob` (private, OIDC auth via `BLOB_STORE_ID`) holds user data as one JSON blob per record under `<site>/...` (`lib/blob-json.js`).

### Otterside

- Teams: `otterside/teams/<id>.json` in Blob, each `{ name, members, at }`.
- Settings: Global Config key `otterside`:
  - `registrationOpen` (bool): set to `false` to close the form.
  - `maxTeams` (number): cap on registrations.
  - `closedMessage` (string): shown when closed.
  - `adminKey` (string): open `/otterside?admin=<adminKey>` to get remove buttons on teams.

### Aksharam (Telugu)

Static, no server code. Everything lives in `public/telugu/`:

- `data.js`: letters, vowel signs, vattulu, words, phrases, the Chilakamma dialogue, padyalu and samethalu.
- `comics.js`: the comic strips (scene art plus speech bubbles placed in %).
- `art.js`: the original SVG illustrations (Seetha, Bujji, Chilakamma the parrot, the crow, props).
- `voice.js`: the voice-first layer: the “Learn by talking” tutor at `#talk`, voice commands (మళ్ళీ, తరువాత, ఆపు) and the floating 🎙️ button that goes to a section or opens a word you say.
- `write.js`: the chalk slate for writing. You trace a letter with your finger beside every big-letter view, and the lessons at `#write` cover tracing, writing a word you see, and writing a word you hear. The check thins the letter to its centre line and compares it with your chalk (coverage × neatness, with partial credit); 80% passes.
- `speech.js`: Web Speech API wrappers. Listening uses `te-IN` speech recognition (Chrome, Edge, Safari); playback uses a Telugu voice if the device has one.
- `api/telugu/tts.js`: Telugu speech for devices with no Telugu voice (most iPads). It fetches each clip once from Google Translate's speech endpoint and caches it in Blob under `telugu/tts/<hash>.mp3`.
- Progress (points, streak, badges, hands-free setting) is kept in the browser's localStorage under `aksharam.v1`.
