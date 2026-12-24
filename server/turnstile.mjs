// So many requests per visitor in so many minutes. The visitor's internet address is only held in memory, scrambled, and everything is forgotten when the minutes are over.
import { createHash, randomBytes } from 'node:crypto';

/** Somebody with IPv6 holds billions of addresses: the first half says whose they are. */
const whose = address => address.includes(':') ? address.split(':').slice(0, 4).join(':') : address;

export function turnstile(most, minutes, { crowd = 50000 } = {}) {
  let salt, seen, end = 0;
  return address => {
    const now = Date.now(); if (now >= end) { salt = randomBytes(16); seen = new Map(); end = now + minutes * 60000; }
    const key = createHash('sha256').update(salt).update(whose(address)).digest('base64url'), n = (seen.get(key) ?? 0) + 1; if (n === 1 && seen.size >= crowd) return false;
    seen.set(key, n); return n <= most;
  };
}
