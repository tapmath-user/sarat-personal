import { list, get, put, del } from '@vercel/blob';

// Small JSON record store on top of the project's private Vercel Blob store.
// One blob per record, so concurrent writes never clobber each other.

export async function listRecords(prefix) {
  const blobs = [];
  let cursor;
  do {
    const page = await list({ prefix, cursor, limit: 1000 });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);

  const records = await Promise.all(
    blobs.map(async (b) => {
      try {
        const res = await get(b.pathname, { access: 'private', useCache: false });
        if (!res || res.statusCode !== 200) return null;
        const data = JSON.parse(await new Response(res.stream).text());
        return { id: b.pathname.slice(prefix.length).replace(/\.json$/, ''), ...data };
      } catch (err) {
        console.error('Could not read', b.pathname, err);
        return null;
      }
    })
  );
  return records.filter(Boolean);
}

export async function putRecord(prefix, id, data) {
  await put(`${prefix}${id}.json`, JSON.stringify(data), {
    access: 'private',
    contentType: 'application/json',
    addRandomSuffix: false,
  });
}

export async function deleteRecord(prefix, id) {
  await del(`${prefix}${id}.json`);
}
