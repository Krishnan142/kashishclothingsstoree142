/**
 * OAuth PKCE helpers. `base64url` is exactly what Shopify expects: no padding,
 * `+` replaced with `-` and `/` replaced with `_`.
 *
 * These use the Web Crypto API (available in Node 18+ and edge runtimes) rather
 * than `node:crypto` so the module can also be traversed by Next.js while
 * bundling server actions.
 */
const toBase64Url = (bytes: Uint8Array): string => {
  let binary = '';

  Array.from(bytes).forEach((byte) => {
    binary += String.fromCharCode(byte);
  });

  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

export const createCodeVerifier = (): string =>
  toBase64Url(globalThis.crypto.getRandomValues(new Uint8Array(32)));

export const createCodeChallenge = async (verifier: string): Promise<string> => {
  const digest = await globalThis.crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(verifier)
  );

  return toBase64Url(new Uint8Array(digest));
};

export const createOAuthState = (): string =>
  toBase64Url(globalThis.crypto.getRandomValues(new Uint8Array(24)));
