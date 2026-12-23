"use client";

import { createContext, useContext } from "react";

type SignIn = typeof import("@/lib/sign-in");

export const WalletContext = createContext({
  open: () => {},
  signOut: () => {},
  /** Gives the functions of our own sign in page. The name is the one typed by a new person. */
  signIn: (_name?: string): Promise<SignIn> => Promise.reject(new Error("No wallet provider")),
});
export const useWallet = () => useContext(WalletContext);
