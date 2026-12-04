// Isometric helpers for the site's flat food drawings (StockArt, SolArt): x runs down to the right, y down to the left,
// z straight up. Every drawing uses the same projection so they read as one set.
export const C = 0.866;

export function iso(cx: number, cy: number) {
  const P = (x: number, y: number, z: number) => [cx + (x - y) * C, cy + (x + y) * 0.5 - z] as const;
  const pt = (x: number, y: number, z: number) =>
    P(x, y, z)
      .map((n) => n.toFixed(1))
      .join(',');
  const poly = (pts: [number, number, number][]) => pts.map((p) => pt(...p)).join(' ');
  /** a box's three visible faces: its top, its front (y = y1) and its right (x = x1) */
  const box = (x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) => ({
    top: poly([
      [x0, y0, z1],
      [x1, y0, z1],
      [x1, y1, z1],
      [x0, y1, z1],
    ]),
    front: poly([
      [x0, y1, z1],
      [x1, y1, z1],
      [x1, y1, z0],
      [x0, y1, z0],
    ]),
    right: poly([
      [x1, y0, z1],
      [x1, y1, z1],
      [x1, y1, z0],
      [x1, y0, z0],
    ]),
  });
  /** a flat circle lying on the ground plane, as an ellipse */
  const disc = (x: number, y: number, z: number, r: number) => {
    const [ex, ey] = P(x, y, z);
    return { cx: ex, cy: ey, rx: r * 1.2247, ry: r * 0.7071 };
  };
  const seg = (a: readonly [number, number], b: readonly [number, number]) =>
    `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
  /** fine vertical hatching on a box's right face (x = x1), Nory's shade */
  const hatchRight = (x: number, y0: number, y1: number, z0: number, z1: number, step = 7) => {
    let d = '';
    for (let y = y0 + step; y < y1 - 1; y += step) d += seg(P(x, y, z1 - 3), P(x, y, z0 + 3));
    return d;
  };
  /** the same on a box's front face (y = y1) */
  const hatchFront = (y: number, x0: number, x1: number, z0: number, z1: number, step = 7) => {
    let d = '';
    for (let x = x0 + step; x < x1 - 1; x += step) d += seg(P(x, y, z1 - 3), P(x, y, z0 + 3));
    return d;
  };
  return { P, pt, poly, box, disc, hatchRight, hatchFront };
}
