import { randomUUID } from 'node:crypto';
import { getStore } from '@netlify/blobs';

const headers = { 'Cache-Control': 'no-store' };

export default async function guestbook(request) {
  if (request.method !== 'GET' && request.method !== 'POST') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, POST' } });
  }

  if (request.method === 'POST') {
    const body = await request.text();
    if (body.length > 4096) return new Response(null, { status: 413 });

    let input;
    try {
      input = JSON.parse(body);
    } catch {
      return new Response(null, { status: 400 });
    }

    const name = typeof input?.name === 'string' ? input.name.trim() : '';
    const message = typeof input?.message === 'string' ? input.message.trim() : '';
    if (!name || name.length > 100 || !message || message.length > 500) {
      return new Response(null, { status: 400 });
    }

    const store = getStore('wedding-guestbook');
    const wish = { name, message, createdAt: new Date().toISOString() };
    await store.setJSON(randomUUID(), wish);
    return Response.json(wish, { status: 201, headers });
  }

  const store = getStore('wedding-guestbook', { consistency: 'strong' });
  const { blobs } = await store.list();
  const entries = await Promise.all(blobs.map(({ key }) => store.get(key, { type: 'json' })));
  const wishes = entries.filter(Boolean);
  wishes.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return Response.json(wishes, { headers });
}
