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
    name: "Manage User",
    email: DEMO_ACCOUNTS[1].email,
    password: DEMO_ACCOUNTS[1].password,
    role: "manage",
  },
  {
    id: "3",
    name: "Manager User",
    email: DEMO_ACCOUNTS[2].email,
    password: DEMO_ACCOUNTS[2].password,
    role: "manager",
  },
  {
    id: "4",
    name: "HR User",
    email: DEMO_ACCOUNTS[3].email,
    password: DEMO_ACCOUNTS[3].password,
    role: "hr",
  },
  {
    id: "5",
    name: "Worker User",
    email: DEMO_ACCOUNTS[4].email,
    password: DEMO_ACCOUNTS[4].password,
    role: "worker",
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
