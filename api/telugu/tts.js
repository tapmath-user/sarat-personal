import { createHash } from 'node:crypto';
import { get, put } from '@vercel/blob';

// Telugu speech for devices that have no Telugu voice (most iPads, many laptops).
// GET /api/telugu/tts?q=<Telugu text>  ->  audio/mpeg
// Each clip is fetched once from Google Translate's speech endpoint and then kept in the
// project's Blob store under telugu/tts/<hash>.mp3, so repeat plays never leave Vercel.

const MAX = 180;
const TELUGU = /^[\u0C00-\u0C7F\s.,!?'"“”‘’…\-–—:;()0-9]+$/;

const audio = (body, extra = {}) =>
  new Response(body, {
    headers: { 'content-type': 'audio/mpeg', 'cache-control': 'public, max-age=31536000, immutable', ...extra },
  });

export async function GET(request) {
  const url = new URL(request.url);
  const q = (url.searchParams.get('q') || '').normalize('NFC').replace(/\s+/g, ' ').trim();
  if (!q || q.length > MAX || !TELUGU.test(q)) {
    return new Response('Telugu text only, up to 180 characters.', { status: 400 });
  }
  const key = `telugu/tts/${createHash('sha256').update(q).digest('hex').slice(0, 32)}.mp3`;

  try {
    const hit = await get(key, { access: 'private' });
    if (hit && hit.statusCode === 200 && hit.stream) return audio(hit.stream, { 'x-aksharam-cache': 'hit' });
  } catch {
    // not stored yet
  }

  const src = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=te&q=${encodeURIComponent(q)}`;
  let res;
  try {
    res = await fetch(src, { headers: { 'user-agent': 'Mozilla/5.0 (Aksharam Telugu learning app)', referer: 'https://translate.google.com/' } });
  } catch (err) {
    console.error('TTS fetch failed', err);
    return new Response('Speech service unreachable', { status: 502 });
  }
  if (!res.ok) return new Response('Speech service error', { status: 502 });
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 200) return new Response('Speech service returned no audio', { status: 502 });

  try {
    await put(key, buf, { access: 'private', contentType: 'audio/mpeg', addRandomSuffix: false, allowOverwrite: true });
  } catch (err) {
    console.error('Could not cache TTS clip', err);
  }
  return audio(buf, { 'x-aksharam-cache': 'miss' });
}
