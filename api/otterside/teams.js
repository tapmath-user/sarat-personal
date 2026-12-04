import { randomBytes, timingSafeEqual } from 'node:crypto';
import { siteConfig } from '../../lib/config.js';
import { listRecords, putRecord, deleteRecord } from '../../lib/blob-json.js';

const PREFIX = 'otterside/teams/';
const DEFAULTS = {
  registrationOpen: true,
  maxTeams: 40,
  closedMessage: 'Registration is closed. See you on the night!',
  adminKey: '',
};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

const clean = (s, max) => String(s ?? '').trim().replace(/\s+/g, ' ').slice(0, max);

function isAdmin(url, cfg) {
  const given = url.searchParams.get('admin') || '';
  const want = String(cfg.adminKey || '');
  if (!given || !want || given.length !== want.length) return false;
  return timingSafeEqual(Buffer.from(given), Buffer.from(want));
}

async function teams() {
  const all = await listRecords(PREFIX);
  return all
    .map(({ id, name, members, at }) => ({ id, name, members, at }))
    .sort((a, b) => (a.at || 0) - (b.at || 0));
}

export async function GET(request) {
  const cfg = await siteConfig('otterside', DEFAULTS);
  try {
    return json({
      teams: await teams(),
      open: !!cfg.registrationOpen,
      closedMessage: cfg.closedMessage,
      admin: isAdmin(new URL(request.url), cfg),
    });
  } catch (err) {
    console.error(err);
    return json({ error: 'Could not load the line-up.' }, 500);
  }
}

export async function POST(request) {
  const cfg = await siteConfig('otterside', DEFAULTS);
  if (!cfg.registrationOpen) return json({ error: cfg.closedMessage }, 403);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'That did not go through. Please try again.' }, 400);
  }
  const name = clean(body?.name, 40);
  const members = (Array.isArray(body?.members) ? body.members : [])
    .map((m) => clean(m, 30))
    .filter(Boolean)
    .slice(0, 3);

  if (name.length < 2) return json({ error: 'Give your team a name first.' }, 400);
  if (!members.length) return json({ error: 'Add at least one team member.' }, 400);

  try {
    const current = await teams();
    if (current.length >= Number(cfg.maxTeams || DEFAULTS.maxTeams))
      return json({ error: 'The list is full. Talk to the Otters team.' }, 409);
    if (current.some((t) => String(t.name).toLowerCase() === name.toLowerCase()))
      return json({ error: 'That team name is taken. Try another.' }, 409);

    const at = Date.now();
    const id = `${at}-${randomBytes(4).toString('hex')}`;
    await putRecord(PREFIX, id, { name, members, at });
    return json({ ok: true, team: { id, name, members, at } }, 201);
  } catch (err) {
    console.error(err);
    return json({ error: 'That did not go through. Please try again.' }, 500);
  }
}

export async function DELETE(request) {
  const url = new URL(request.url);
  const cfg = await siteConfig('otterside', DEFAULTS);
  if (!isAdmin(url, cfg)) return json({ error: 'Not allowed.' }, 403);
  const id = url.searchParams.get('id') || '';
  if (!/^[\w-]+$/.test(id)) return json({ error: 'Bad id.' }, 400);
  try {
    await deleteRecord(PREFIX, id);
    return json({ ok: true });
  } catch (err) {
    console.error(err);
    return json({ error: 'Could not remove that team.' }, 500);
  }
}
