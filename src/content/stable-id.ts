/** Deterministic UUIDs from path segments (stable across re-seeds). */
export function stableId(...parts: string[]): string {
  const input = parts.join('/');
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  const hex = (n: number, len: number) => (n >>> 0).toString(16).padStart(len, '0');
  const a = hex(h, 8);
  const b = hex(Math.imul(h, 2654435761), 4);
  const c = hex(Math.imul(h, 2246822519), 4);
  const d = hex(Math.imul(h, 3266489917), 12);
  return `${a.slice(0, 8)}-${a.slice(0, 4)}-4${b.slice(1, 4)}-8${c.slice(0, 3)}-${d.slice(0, 12)}`;
}

export const PLATFORM_SOURCE_ID = 'b0000001-0001-4001-8001-000000000001';
