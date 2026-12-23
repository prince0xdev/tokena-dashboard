"use client";

import { ACCOUNT } from "@/data/account";
import { useStored } from "@/lib/storage";
import type { Demo } from "./types";

/** The example account, kept in the browser. Change the number in the key when its shape changes. */
export const useDemo = () => useStored<Demo>("tokena:account-2", ACCOUNT);
