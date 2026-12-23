"use client";

import { createContext, useContext } from "react";

type SignIn = typeof import("@/lib/sign-in");

export const WalletContext = createContext({
  open: () => Promise.resolve(),
  signOut: () => Promise.resolve(),
  /** Gives the functions of our own sign in page. The name is the one typed by a new person. */
  signIn: (_name?: string): Promise<SignIn> => Promise.reject(new Error("No wallet provider")),
  /** Opens the account in our database once Reown has accepted the person. */
  enter: () => Promise.resolve(),
  /** True while our database opens the account. */
  isEntering: false,
});
export const useWallet = () => useContext(WalletContext);
