export type Point = number[]; // [distance km, elevation m]

/** SVG paths for an elevation profile inside a w x h box. */
export function profilePaths(points: Point[], w: number, h: number, top = 0, base = 0) {
  const end = points[points.length - 1][0];
  const heights = points.map((p) => p[1]);
  const min = Math.min(...heights);
  const max = Math.max(...heights);
  const xy = points.map(([km, m]) => [
    (km / end) * w,
    h - base - ((m - min) / (max - min || 1)) * (h - top - base),
  ]);
  const line = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
  return { line, area: `${line}L${w} ${h}L0 ${h}Z` };
}

/** Where a distance falls on the profile, as fractions of width and height range. */
export function pointAt(points: Point[], km: number) {
  const end = points[points.length - 1][0];
  const heights = points.map((p) => p[1]);
  const min = Math.min(...heights);
  const max = Math.max(...heights);
  const i = Math.max(1, points.findIndex((p) => p[0] >= km));
  const [a, b] = [points[i - 1], points[i]];
  const m = a[1] + ((b[1] - a[1]) * (km - a[0])) / (b[0] - a[0] || 1);
  return { x: km / end, y: (m - min) / (max - min) };
}
