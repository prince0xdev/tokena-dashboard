import type { NextConfig } from "next";

export default {
  // Links shared while the first version was online.
  redirects: async () => ["/Dashboard", "/News", "/Activities", "/Card"].map((source) => ({ source, destination: "/", permanent: true })),
} satisfies NextConfig;
