// Contact messages written while offline are kept on this device and sent
// automatically when the connection comes back, so nothing typed is lost.
const KEY = 'contact-queue';

export type Message = { action: string; fields: Record<string, string> };

export const loadQueue = (): Message[] => {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
};
const saveQueue = (q: Message[]) => {
  if (q.length) localStorage.setItem(KEY, JSON.stringify(q)); else localStorage.removeItem(KEY);
};
export const enqueue = (m: Message) => saveQueue([...loadQueue(), m]);

// Returns 'sent', 'rejected' (Formspree said no) or 'network' (couldn't reach it).
export async function send(m: Message): Promise<'sent' | 'rejected' | 'network'> {
  const body = new FormData();
  for (const [k, v] of Object.entries(m.fields)) body.append(k, v);
  try {
    const res = await fetch(m.action, { method: 'POST', body, headers: { Accept: 'application/json' } });
    return res.ok ? 'sent' : 'rejected';
  } catch {
    return 'network';
  }
}

let flushing = false;
export async function flushQueue(): Promise<number> {
  if (flushing || !navigator.onLine) return 0;
  flushing = true;
  let sent = 0;
  try {
    const left: Message[] = [];
    for (const m of loadQueue()) {
      const r = await send(m);
      if (r === 'sent') sent++;
      else if (r === 'network') left.push(m);
      // 'rejected' messages are dropped so they don't retry forever.
    }
    saveQueue(left);
  } finally {
    flushing = false;
  }
  if (sent) dispatchEvent(new CustomEvent('contact-queue-sent', { detail: sent }));
  return sent;
}
