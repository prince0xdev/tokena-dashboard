import type { jsPDF } from "jspdf";

/** An A4 page, in millimetres. */
export const LEFT = 22;
export const RIGHT = 188;
export const BOTTOM = 297;

const INK = "#14161a";
const GRAY = "#6b7079";
const LINE = "#dfe1e5";
const BLUE = "#006eff";

interface Style {
  size?: number;
  bold?: boolean;
  gray?: boolean;
  align?: "left" | "right";
  /** Longer texts continue on the next line. */
  width?: number;
}

/** The font has no naira sign and no narrow space. */
const printable = (text: string) =>
  text
    .replaceAll("\u202f", "\u00a0")
    .replace(/₦(?=\d)/g, "NGN\u00a0")
    .replaceAll("₦", "NGN");

/** Tools to write on the page. Only the logo has a color. */
export function pen(doc: jsPDF) {
  /** Returns the place of the line that follows. */
  const write = (text: string, x: number, y: number, style: Style = {}) => {
    const { size = 10, bold, gray, align = "left", width = 80 } = style;
    doc.setFont("Mona", bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.setTextColor(gray ? GRAY : INK);
    const lines: string[] = doc.splitTextToSize(printable(text), width);
    const step = size * 0.5;
    lines.forEach((line, i) => doc.text(line, x, y + i * step, { align }));
    return y + lines.length * step;
  };

  const rule = (y: number, from = LEFT, isStrong = false) => {
    doc.setDrawColor(isStrong ? INK : LINE);
    doc.setLineWidth(isStrong ? 0.4 : 0.2);
    doc.line(from, y, RIGHT, y);
  };

  /** The two coins of the logo, on a grid of 24. */
  const logo = (x: number, y: number, size: number) => {
    const at = (value: number) => (value / 24) * size;
    const line = ([first, ...rest]: number[][]) =>
      doc.lines(
        rest.map(([a, b], i) => {
          const [c, d] = i ? rest[i - 1] : first;
          return [at(a - c), at(b - d)];
        }),
        x + at(first[0]),
        y + at(first[1]),
      );
    doc.setDrawColor(BLUE);
    doc.setLineWidth(at(2));
    doc.setLineCap("round");
    doc.setLineJoin("round");
    doc.circle(x + at(8), y + at(8), at(6), "S");
    // The second coin stands behind the first one, so a part of its circle is hidden.
    const points = Array.from({ length: 41 }, (_, i) => {
      const angle = -1.215 + (i / 40) * 4.02;
      return [16 + 6 * Math.cos(angle), 16 + 6 * Math.sin(angle)];
    });
    line(points);
    line([[7, 6], [8, 6], [8, 10]]); // prettier-ignore
    line([[16.71, 13.88], [17.41, 14.59], [14.59, 17.41]]); // prettier-ignore
  };

  return { write, rule, logo };
}
