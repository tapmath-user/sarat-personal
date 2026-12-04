import { createClient } from '@vercel/edge-config';

// The project's Global Config (Edge Config) connection string lives in GLOBAL_CONFIG.
// Each site keeps its settings under its own key (e.g. "otterside").
let client;
function edge() {
  const conn = process.env.GLOBAL_CONFIG || process.env.EDGE_CONFIG;
  if (!conn) return null;
  if (!client) client = createClient(conn);
  return client;
}

export async function siteConfig(key, defaults = {}) {
  try {
    const c = edge();
    const value = c ? await c.get(key) : null;
    return { ...defaults, ...(value && typeof value === 'object' ? value : {}) };
  } catch (err) {
    console.error(`Global Config read failed for "${key}":`, err);
    return { ...defaults };
  }
}
