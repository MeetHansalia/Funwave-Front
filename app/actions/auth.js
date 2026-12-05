"use server";

import { redirect } from "next/navigation";
import { ROLE_HOME, ROLES } from "@/lib/definitions";
import { createSession, deleteSession } from "@/lib/session";
import { findUserByCredentials } from "@/lib/users";

function isRole(value) {
  return ROLES.includes(value);
}

export async function login(_prevState, formData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const roleValue = String(formData.get("role") ?? "").trim();

  const errors = {};

  if (!email) {
    errors.email = ["Email is required."];
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = ["Please enter a valid email."];
  }

  if (!password) {
    errors.password = ["Password is required."];
  }

  if (!roleValue || !isRole(roleValue)) {
    errors.role = ["Please select a valid role."];
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  const role = roleValue;
  const user = await findUserByCredentials(email, password);

  if (!user) {
    return { message: "Invalid email or password." };
  }

  if (user.role !== role) {
    return {
      message: `This account belongs to the ${user.role} role. Select ${user.role} to continue.`,
    };
  }

  await createSession(user.id, user.role);
  redirect(ROLE_HOME[user.role]);
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}
