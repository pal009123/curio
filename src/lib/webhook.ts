import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { lookup } from 'node:dns/promises';
import { isIP } from 'node:net';

export function webhookSignature(secret: string, timestamp: string, id: string, body: string) {
  return `sha256=${createHmac('sha256', secret).update(`${timestamp}.${id}.${body}`).digest('hex')}`;
}

// Receivers must also persist event IDs to prevent processing a valid delivery twice.
export function verifyWebhook(secret: string, timestamp: string, id: string, body: string, signature: string, now = Date.now()) {
  if (secret.length < 32 || !/^\d{10}$/.test(timestamp) || !/^[a-zA-Z0-9_-]{1,128}$/.test(id) ||
      !/^sha256=[a-f0-9]{64}$/.test(signature) || Math.abs(now / 1000 - Number(timestamp)) > 300) return false;
  return timingSafeEqual(Buffer.from(signature), Buffer.from(webhookSignature(secret, timestamp, id, body)));
}

export function webhookDestination(value: string) {
  const url = new URL(value);
  const host = url.hostname.replace(/^\[|\]$/g, '').toLowerCase();
  // Operator-controlled destinations only. Reject IP literals altogether, including private IPv6.
  if (url.protocol !== 'https:' || url.username || url.password || url.hash ||
      isIP(host) || !host.includes('.') || host.endsWith('.localhost') ||
      host.endsWith('.local') || host.endsWith('.internal')) {
    throw new Error('Webhook destination must be a public HTTPS hostname without credentials or fragments.');
  }
  return url;
}

function isPrivateIp(rawIp: string): boolean {
  const ip = rawIp.toLowerCase().replace(/^::ffff:/, '');
  if (ip === '::1' || ip === '::' || ip.startsWith('fc') || ip.startsWith('fd') || ip.startsWith('fe80:')) {
    return true;
  }
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some(Number.isNaN)) return false;
  const [a, b] = parts;
  return (
    a === 0 ||
    a === 10 ||
    a === 127 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168)
  );
}

export async function sendCatalogWebhook({ url, secret, courses, eventId = randomUUID(), fetchImpl = fetch, timeoutMs = 10_000 }: {
  url: string; secret: string; courses: unknown[]; eventId?: string;
  fetchImpl?: typeof fetch; timeoutMs?: number;
}) {
  const destination = webhookDestination(url);
  if (fetchImpl === fetch) {
    const records = await lookup(destination.hostname, { all: true });
    if (!records.length || records.some(r => isPrivateIp(r.address))) {
      throw new Error('Webhook destination must resolve to a public IP address.');
    }
  }
  if (secret.length < 32) throw new Error('Webhook secret must contain at least 32 characters.');
  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(eventId)) throw new Error('Invalid webhook event ID.');
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const body = JSON.stringify({ id: eventId, type: 'catalog.updated', data: { courses } });
  const response = await fetchImpl(destination, {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(timeoutMs),
    headers: {
      'content-type': 'application/json',
      'x-curio-id': eventId,
      'x-curio-timestamp': timestamp,
      'x-curio-signature': webhookSignature(secret, timestamp, eventId, body),
    },
    body,
  });
  await response.body?.cancel();
  if (!response.ok) throw new Error(`Webhook delivery failed with HTTP ${response.status}.`);
  return { eventId, status: response.status };
}
