// Who is looking at this page?
//
// When access control is enabled on an environment, Omega's gateway handles the
// whole OIDC dance and then hands the request to us with the ID token in an
// HttpOnly cookie named `__Secure-OmegaAccessControl`. HttpOnly means client
// JavaScript cannot read it — only server code can. So this file runs on the
// server, reads the cookie, and passes a plain name down to the browser.
//
// We wrote no auth code: no redirect, no callback route, no token exchange, no
// session store. The gateway already rejected anyone who isn't signed in.
//
// Note on trust: we decode the token, we don't verify its signature. The
// request only reaches us because the gateway authorized it, so the cookie is
// already trustworthy at this point. A belt-and-braces version would verify
// with `aws-jwt-verify` against the provider's JWKS.

import { cookies } from "next/headers";

const OMEGA_AUTH_COOKIE = "__Secure-OmegaAccessControl";

export type Viewer = {
  firstName: string | null;
  email: string | null;
};

// The claims we care about. An OIDC ID token carries far more than this.
type IdTokenClaims = {
  given_name?: string;
  name?: string;
  "cognito:username"?: string;
  email?: string;
};

function decodeClaims(jwt: string): IdTokenClaims | null {
  const payload = jwt.split(".")[1];
  if (!payload) return null;
  try {
    // Base64url -> JSON. No signature check; see the note above.
    const json = Buffer.from(payload, "base64url").toString("utf8");
    return JSON.parse(json) as IdTokenClaims;
  } catch {
    return null;
  }
}

export async function getViewer(): Promise<Viewer | null> {
  const token = (await cookies()).get(OMEGA_AUTH_COOKIE)?.value;
  if (!token) return null; // ungated environment, or nobody signed in

  const claims = decodeClaims(token);
  if (!claims) return null;

  // Prefer a real first name; fall back to the first word of `name`, then to
  // the local part of the email so we always have something friendly to say.
  const firstName =
    claims.given_name ??
    claims.name?.split(" ")[0] ??
    claims.email?.split("@")[0] ??
    null;

  return { firstName, email: claims.email ?? null };
}
