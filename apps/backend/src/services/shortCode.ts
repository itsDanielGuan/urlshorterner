import { randomBytes } from "node:crypto";

const alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

export function generateCode(length = 5): string {
  // Rejection sampling to avoid modulo bias.
  const out: string[] = [];
  const max = alphabet.length; // 62
  const threshold = Math.floor(256 / max) * max; // 248

  while (out.length < length) {
    const buf = randomBytes(16);
    for (const b of buf) {
      if (b >= threshold) continue;
      out.push(alphabet[b % max]);
      if (out.length === length) break;
    }
  }

  return out.join("");
}

