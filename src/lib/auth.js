
"use client";

import { createAuthClient } from "better-auth/react";

export const auth = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

export const authClient = auth;

export const {
  signIn,
  signUp,
  signOut,
  useSession,
} = auth;
