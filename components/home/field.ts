// Project a rippled sphere of latitude rings into a 900 × 780 artboard.
const { sin, cos } = Math;
export function point(u: number, v: number, lift = 0) {
  const lat = v * 1.56;
  const waist = Math.exp(-v * v * 3);
  const twist = u + 0.23 * sin(lat * 2 + 0.7);
  const bend =
    lat +
    waist * (0.66 * sin(2 * twist - 1) + 0.11 * sin(3 * twist - 0.8 + lat * 4));
  const r =
    292 +
    lift +
    0.63 *
      waist *
      (26 * cos(3 * twist - lat * 4) +
        17 * sin(u * 5 + lat * 7) +
        11 * sin(u + lat * 8));
  const x = r * cos(bend) * cos(u),
    y = r * sin(bend),
    z = r * cos(bend) * sin(u);
  const depth = 1 + z * 0.00043;
  return [
    450 + depth * (x * 0.934 + y * 0.36),
    390 + depth * (y * 0.934 - x * 0.36),
    z,
  ];
}
