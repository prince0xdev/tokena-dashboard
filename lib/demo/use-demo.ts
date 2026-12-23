"use client";

import { ACCOUNT } from "@/data/account";
import { useStored } from "@/lib/storage";
import type { Demo } from "./types";

/** The example account, shared by every page and kept in the browser. */
export const useDemo = () => useStored<Demo>("tokena:account", ACCOUNT);
