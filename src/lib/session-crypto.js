import { SignJWT, jwtVerify } from "jose";

function getEncodedKey() {
  const secretKey = process.env.SESSION_SECRET;

  if (!secretKey || !secretKey.trim()) {
    throw new Error(
      "SESSION_SECRET is missing or empty. Add it to `.env.local` and restart the dev server.",
    );
  }

  return new TextEncoder().encode(secretKey);
}

export async function encrypt(payload) {
  const encodedKey = getEncodedKey();

  return new SignJWT({
    userId: payload.userId,
    role: payload.role,
    expiresAt: payload.expiresAt.toISOString(),
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(encodedKey);
}

export async function decrypt(session = "") {
  try {
    if (!session) {
      return null;
    }

    const encodedKey = getEncodedKey();
    const { payload } = await jwtVerify(session, encodedKey, {
      algorithms: ["HS256"],
    });
    return payload;
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes("SESSION_SECRET is missing")
    ) {
      throw error;
    }

    return null;
  }
}
