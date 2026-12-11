import "server-only";
import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

const keyLength = 64;
const saltLength = 16;
const scryptOptions = { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 };

function deriveKey(password: string, salt: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, keyLength, scryptOptions, (error, key) => {
      if (error) reject(error);
      else resolve(key);
    });
  });
}

export async function hashPassword(password: string) {
  const salt = randomBytes(saltLength);
  const key = await deriveKey(password, salt);
  return `scrypt-v1:${salt.toString("hex")}:${key.toString("hex")}`;
}

export async function verifyPassword(password: string, storedHash?: string) {
  const parts = storedHash?.match(/^scrypt-v1:([0-9a-f]{32}):([0-9a-f]{128})$/);
  // Do comparable work for unknown accounts and invalid hashes.
  const salt = parts ? Buffer.from(parts[1], "hex") : Buffer.alloc(saltLength);
  const expected = parts ? Buffer.from(parts[2], "hex") : Buffer.alloc(keyLength);
  const candidate = await deriveKey(password, salt);
  return timingSafeEqual(expected, candidate) && Boolean(parts);
}
