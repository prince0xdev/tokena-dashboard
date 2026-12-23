import { coins, peaks, rosette, weave } from "@/lib/card-patterns";

export interface CardDesign {
  name: string;
  /** From the lit corner to the dark one. */
  colors: [light: string, main: string, dark: string];
  ink: string;
  /** Light side of the engraved lines. */
  engraving: string;
  edge: string;
  pattern: string;
}

const LIGHT = "rgb(255 255 255 / 0.42)";

export const DESIGNS = {
  cobalt: {
    name: "Cobalt",
    colors: ["#3f97ff", "#0057e0", "#001d6b"],
    ink: "#ffffff",
    engraving: LIGHT,
    edge: "#0a3fa8",
    pattern: coins(),
  },
  graphite: {
    name: "Graphite",
    colors: ["#5b636f", "#23272e", "#090b0e"],
    ink: "#eef1f5",
    engraving: "rgb(214 226 240 / 0.45)",
    edge: "#4a515c",
    pattern: peaks(),
  },
  terracotta: {
    name: "Terracotta",
    colors: ["#ee7d4a", "#b83f17", "#571304"],
    ink: "#fff4ea",
    engraving: "rgb(255 214 178 / 0.5)",
    edge: "#8a2e10",
    pattern: weave(),
  },
  ivory: {
    name: "Ivory",
    colors: ["#fffdf6", "#e6dcc6", "#b5a583"],
    ink: "#2a2215",
    engraving: "rgb(122 98 52 / 0.5)",
    edge: "#c9ba98",
    pattern: rosette(),
  },
} satisfies Record<string, CardDesign>;

export type DesignId = keyof typeof DESIGNS;
