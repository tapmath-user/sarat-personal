# sarat-personal

Live sites deployed to the Vercel project `sarat-personal`. Each site gets its own path.

| Path | What |
| --- | --- |
| `/` | Index of sites |
| `/otterside` | The Otterside, a music quiz night poster with live team registration |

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
