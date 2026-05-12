import { SignJWT, jwtVerify } from "jose";

const ALG = "HS256";
const TOKEN_TTL_MINS = 15;
const SESSION_TTL_DAYS = 30;

function secretKey(secret: string) {
  return new TextEncoder().encode(secret);
}

export async function createMagicToken(email: string, secret: string): Promise<string> {
  return new SignJWT({ email, type: "magic" })
    .setProtectedHeader({ alg: ALG })
    .setIssuedAt()
    .setExpirationTime(`${TOKEN_TTL_MINS}m`)
    .sign(secretKey(secret));
}

export async function verifyMagicToken(
  token: string,
  secret: string
): Promise<{ email: string } | null> {
  try {
    const { payload } = await jwtVerify(token, secretKey(secret));
    if (payload.type !== "magic" || typeof payload.email !== "string") return null;
    return { email: payload.email };
  } catch {
    return null;
  }
}

export async function createSessionToken(
  contactId: string,
  email: string,
  secret: string
): Promise<string> {
  return new SignJWT({ sub: contactId, email, type: "session" })
    .setProtectedHeader({ alg: ALG })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_DAYS}d`)
    .sign(secretKey(secret));
}

export async function verifySessionToken(
  token: string,
  secret: string
): Promise<{ contactId: string; email: string } | null> {
  try {
    const { payload } = await jwtVerify(token, secretKey(secret));
    if (
      payload.type !== "session" ||
      typeof payload.sub !== "string" ||
      typeof payload.email !== "string"
    )
      return null;
    return { contactId: payload.sub, email: payload.email };
  } catch {
    return null;
  }
}

export function sessionCookieOptions(secure: boolean) {
  return [
    `Path=/`,
    `HttpOnly`,
    `SameSite=Strict`,
    secure ? "Secure" : "",
    `Max-Age=${SESSION_TTL_DAYS * 24 * 60 * 60}`,
  ]
    .filter(Boolean)
    .join("; ");
}
