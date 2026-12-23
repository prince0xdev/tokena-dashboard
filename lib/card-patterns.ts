/** Patterns engraved on the cards, as SVG paths in a box of 856 by 540, the shape of a bank card. */

const WIDTH = 856;
const HEIGHT = 540;
const range = (count: number) => Array.from({ length: count }, (_, i) => i);
const circle = (x: number, y: number, r: number) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
const line = (points: [number, number][]) =>
  points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");

/** Two coins sending out waves that cross, after the logo. */
export const coins = () =>
  range(46)
    .map((i) => circle(560, 330, 14 + i * 13) + circle(690, 190, 14 + i * 13))
    .join("");

/** The mountains of a market chart, drawn in slices. */
export function peaks() {
  const hills = [
    [250, 90, 130],
    [430, 70, 210],
    [600, 60, 150],
    [740, 80, 240],
  ];
  return range(30)
    .map((row) => {
      const depth = Math.sin((row / 29) * Math.PI);
      const y = 150 + row * 14;
      return line(
        range(108).map((i) => {
          const x = i * 8;
          const height = hills.reduce(
            (sum, [center, width, top], h) =>
              sum + top * Math.exp(-(((x - center - Math.sin(row / 4 + h) * 26) / width) ** 2)),
            0,
          );
          return [x, y - height * depth * 0.62 - Math.sin(x / 19 + row) * 2];
        }),
      );
    })
    .join("");
}

/** Woven bands: tiles of arcs turned one way or the other, like a cloth. */
export function weave() {
  const size = 108;
  const arcs = [18, 30, 42, 54, 66, 78, 90];
  return range(8 * 5)
    .map((i) => {
      const [column, row] = [i % 8, Math.floor(i / 8)];
      const [x, y] = [column * size, row * size];
      const turned = (column * 3 + row * 5 + ((column * row) % 3)) % 2 === 0;
      return arcs
        .map((r) =>
          turned
            ? `M${x + r} ${y}A${r} ${r} 0 0 1 ${x} ${y + r}M${x + size - r} ${y + size}A${r} ${r} 0 0 1 ${x + size} ${y + size - r}`
            : `M${x + size - r} ${y}A${r} ${r} 0 0 0 ${x + size} ${y + r}M${x} ${y + size - r}A${r} ${r} 0 0 1 ${x + r} ${y + size}`,
        )
        .join("");
    })
    .join("");
}

/** A rosette of fine lines, as on banknotes. */
export const rosette = () =>
  range(26)
    .map((turn) =>
      line(
        range(241).map((i) => {
          const angle = (i / 240) * Math.PI * 2;
          const wave = Math.sin(angle * 12 + turn * 0.24) * (16 + turn * 1.6);
          const radius = 46 + turn * 15 + wave;
          return [WIDTH * 0.7 + Math.cos(angle) * radius, HEIGHT * 0.5 + Math.sin(angle) * radius];
        }),
      ),
    )
    .join("");
