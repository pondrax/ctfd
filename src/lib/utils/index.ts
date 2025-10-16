import { init } from '@paralleldrive/cuid2';
import { hash, verify } from "@node-rs/argon2";

/**
 * Hash a plaintext password.
 * Returns the encoded Argon2 string you should store in your DB.
 */
export async function hashPassword(plain: string) {
  // sensible starting options — tune to your hardware in prod
  const opts = {
    memoryCost: 2 ** 16,    // 65536 (≈64 MiB) — adjust per-server
    timeCost: 3,            // iterations
    parallelism: 1,         // threads
    hashLength: 32,         // bytes
    // variant/type defaults to Argon2id (recommended) in many implementations;
    // you can set e.g. `type: "Argon2id"` if you need explicitness (see lib docs).
  };

  // returns encoded string like:
  // $argon2id$v=19$m=65536,t=3,p=1$<salt>$<hash>
  return await hash(plain, opts);
}

/**
 * Verify a candidate password against a stored encoded hash.
 * Returns boolean.
 */
export async function verifyPassword(encodedHash: string, candidate: string) {
  // verify(encodedHash, candidate) -> Promise<boolean>
  return await verify(encodedHash, candidate);
}

export const createId = init({
  length: 15,
});