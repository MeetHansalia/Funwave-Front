import "server-only";

import { DEMO_ACCOUNTS } from "./definitions";

const USERS = [
  {
    id: "1",
    name: "Admin User",
    email: DEMO_ACCOUNTS[0].email,
    password: DEMO_ACCOUNTS[0].password,
    role: "admin",
  },
  {
    id: "2",
    name: "Manager User",
    email: DEMO_ACCOUNTS[1].email,
    password: DEMO_ACCOUNTS[1].password,
    role: "manager",
  },
  {
    id: "3",
    name: "Editor User",
    email: DEMO_ACCOUNTS[2].email,
    password: DEMO_ACCOUNTS[2].password,
    role: "editor",
  },
];

export async function findUserByCredentials(email, password) {
  const user = USERS.find(
    (entry) =>
      entry.email.toLowerCase() === email.toLowerCase() &&
      entry.password === password,
  );
  return user ?? null;
}

export async function findUserById(userId) {
  return USERS.find((entry) => entry.id === userId) ?? null;
}
