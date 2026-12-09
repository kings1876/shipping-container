import { Redis } from '@upstash/redis';

/**
 * Reply portal storage: one Redis hash of leads (quote requests and contact messages).
 * Without a Redis connection every function is a no-op, so the forms still email the lead through.
 */
const CREDENTIAL_CANDIDATES: [string, string][] = [
  ['UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN'],
  ['KV_REST_API_URL', 'KV_REST_API_TOKEN'],
  ['STORAGE_REST_API_URL', 'STORAGE_REST_API_TOKEN'],
  ['STORAGE_KV_REST_API_URL', 'STORAGE_KV_REST_API_TOKEN'],
  ['UPSTASH_REDIS_KV_REST_API_URL', 'UPSTASH_REDIS_KV_REST_API_TOKEN'],
];

const KEY = 'sr:leads';

export type LeadReply = { subject: string; body: string; sentAt: string };

export type StoredLead = {
  id: string;
  kind: 'quote' | 'contact' | 'order';
  name: string;
  email: string;
  phone: string;
  fields: [string, string][];
  status: 'new' | 'replied';
  createdAt: string;
  replies: LeadReply[];
};

let cached: Redis | null | undefined;
function getRedis(): Redis | null {
  if (cached !== undefined) return cached;
  for (const [urlKey, tokenKey] of CREDENTIAL_CANDIDATES) {
    const url = process.env[urlKey];
    const token = process.env[tokenKey];
    if (url && token) {
      cached = new Redis({ url, token });
      return cached;
    }
  }
  cached = null;
  return null;
}

export const isStoreConfigured = () => getRedis() !== null;

const parse = (v: unknown): StoredLead => (typeof v === 'string' ? JSON.parse(v) : (v as StoredLead));

export async function saveLead(lead: StoredLead): Promise<boolean> {
  const redis = getRedis();
  if (!redis) return false;
  try {
    await redis.hset(KEY, { [lead.id]: JSON.stringify(lead) });
    return true;
  } catch {
    return false;
  }
}

export async function listLeads(): Promise<StoredLead[]> {
  const redis = getRedis();
  if (!redis) return [];
  const all = await redis.hgetall(KEY);
  if (!all) return [];
  return Object.values(all)
    .map(parse)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function getLead(id: string): Promise<StoredLead | null> {
  const redis = getRedis();
  if (!redis) return null;
  const raw = await redis.hget(KEY, id);
  return raw ? parse(raw) : null;
}

export async function markReplied(id: string, reply: LeadReply): Promise<void> {
  const lead = await getLead(id);
  if (!lead) return;
  lead.status = 'replied';
  lead.replies = [...(lead.replies || []), reply];
  await saveLead(lead);
}

export async function deleteLead(id: string): Promise<void> {
  const redis = getRedis();
  if (redis) await redis.hdel(KEY, id);
}
