import "server-only";

import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { decrypt } from "./session-crypto";
import { findUserById } from "./users";

export const verifySession = cache(async () => {
  const cookie = (await cookies()).get("session")?.value;
  const session = await decrypt(cookie);

  if (!session?.userId) {
    redirect("/login");
  }

  return {
    isAuth: true,
    userId: session.userId,
    role: session.role,
  };
});

export const getUser = cache(async () => {
  const session = await verifySession();
  const user = await findUserById(session.userId);

  if (!user) {
    redirect("/login");
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
});

export async function requireRole(allowed) {
  const user = await getUser();

  if (!allowed.includes(user.role)) {
    redirect("/login");
  }

  return user;
}
