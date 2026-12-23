export interface Tile<T> {
  item: T;
  /** Position and size, in percent of the map. */
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Splits a rectangle into one tile per item, each with an area proportional to its value.
 * This is the "squarified" method: it fills one strip at a time along the shorter side and
 * closes the strip as soon as another item would make its tiles longer and thinner.
 * `ratio` is width divided by height. Items must be sorted, largest first.
 */
export function treemap<T>(items: T[], valueOf: (item: T) => number, ratio: number): Tile<T>[] {
  const total = items.reduce((sum, item) => sum + valueOf(item), 0);
  const tiles: Tile<T>[] = [];
  let [x, y, width, height] = [0, 0, ratio, 1];
  const areas = items.map((item) => (valueOf(item) / total) * ratio);

  /** Longest side divided by shortest side, for the worst tile of a strip. */
  const worst = (strip: number[], side: number) => {
    const sum = strip.reduce((a, b) => a + b, 0);
    return Math.max((side * side * Math.max(...strip)) / (sum * sum), (sum * sum) / (side * side * Math.min(...strip)));
  };

  for (let start = 0; start < items.length; ) {
    const side = Math.min(width, height);
    let end = start + 1;
    while (end < items.length && worst(areas.slice(start, end + 1), side) <= worst(areas.slice(start, end), side)) end++;

    const strip = areas.slice(start, end);
    const thickness = strip.reduce((a, b) => a + b, 0) / side;
    const vertical = width >= height;
    let offset = 0;
    strip.forEach((area, i) => {
      const length = area / thickness;
      const tile = vertical ? { x, y: y + offset, width: thickness, height: length } : { x: x + offset, y, width: length, height: thickness };
      tiles.push({ item: items[start + i], x: (tile.x / ratio) * 100, y: tile.y * 100, width: (tile.width / ratio) * 100, height: tile.height * 100 });
      offset += length;
    });
    if (vertical) [x, width] = [x + thickness, width - thickness];
    else [y, height] = [y + thickness, height - thickness];
    start = end;
  }
  return tiles;
}
