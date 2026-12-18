// Who is publishing: a GitHub Actions run proves which repo and tag it runs for with an OIDC token signed by GitHub. Checking the token here
// means no shared secret has to be stored in any app repo: a repo on the publishers list can publish, and nobody else can.
import { HttpError } from './errors.js';

export const ISSUER = 'https://token.actions.githubusercontent.com';
export const AUDIENCE = 'sqiril-apps';

const b64url = (s) => {
  const t = String(s).replace(/-/g, '+').replace(/_/g, '/');
  return Uint8Array.from(atob(t + '='.repeat((4 - (t.length % 4)) % 4)), (c) => c.charCodeAt(0));
};
const json = (part) => JSON.parse(new TextDecoder().decode(b64url(part)));

let cached = { at: 0, keys: [] };
/** GitHub's signing keys, kept for an hour. */
export async function githubKeys(fetcher = fetch) {
  if (cached.keys.length && Date.now() - cached.at < 60 * 60 * 1000) return cached.keys;
  const res = await fetcher(`${ISSUER}/.well-known/jwks`, { headers: { accept: 'application/json' } });
  if (!res.ok) throw new HttpError(503, 'GitHub\'s signing keys could not be fetched. Try again in a minute.');
  const keys = (await res.json())?.keys;
  if (!Array.isArray(keys) || !keys.length) throw new HttpError(503, 'GitHub returned no signing keys.');
  cached = { at: Date.now(), keys };
  return keys;
}

/**
 * The claims of a valid GitHub Actions token: signed by one of `keys` (RS256), issued by GitHub, for `audience`, and not expired.
 * Throws HttpError 401 otherwise. `now` is in milliseconds.
 */
export async function verifyGithubToken(token, { keys, audience = AUDIENCE, now = Date.now() }) {
  const parts = String(token ?? '').split('.');
  if (parts.length !== 3) throw new HttpError(401, 'The publish request needs a GitHub Actions token.');
  let header, claims;
  try { header = json(parts[0]); claims = json(parts[1]); } catch { throw new HttpError(401, 'The token is not readable.'); }
  if (header?.alg !== 'RS256') throw new HttpError(401, 'The token is not signed the way GitHub signs.');
  const jwk = keys.find((k) => k?.kid === header.kid && k?.kty === 'RSA');
  if (!jwk) throw new HttpError(401, 'The token was not signed by GitHub.');
  const key = await crypto.subtle.importKey('jwk', { kty: 'RSA', n: jwk.n, e: jwk.e, alg: 'RS256', ext: true }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const signed = new TextEncoder().encode(`${parts[0]}.${parts[1]}`);
  let ok = false;
  try { ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64url(parts[2]), signed); } catch { ok = false; }
  if (!ok) throw new HttpError(401, 'The token\'s signature is not valid.');
  const t = Math.floor(now / 1000);
  if (claims.iss !== ISSUER) throw new HttpError(401, 'The token was not issued by GitHub Actions.');
  const aud = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
  if (!aud.includes(audience)) throw new HttpError(401, `The token is not meant for this list (its audience must be "${audience}").`);
  if (typeof claims.exp !== 'number' || claims.exp < t - 60) throw new HttpError(401, 'The token has expired.');
  if (typeof claims.nbf === 'number' && claims.nbf > t + 60) throw new HttpError(401, 'The token is not valid yet.');
  if (typeof claims.repository !== 'string' || !/^[\w.-]+\/[\w.-]+$/.test(claims.repository)) throw new HttpError(401, 'The token does not name a repo.');
  return claims;
}
