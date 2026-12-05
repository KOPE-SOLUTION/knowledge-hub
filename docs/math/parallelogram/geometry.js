// A–B is the base. F is directly below D, and G is directly below C.
function parallelogramGeometry(unit, left, bottom) {
  const A = [left, bottom];
  const B = [left + 6 * unit, bottom];
  const D = [left + 2 * unit, bottom - 4 * unit];
  const C = [B[0] + 2 * unit, D[1]];
  const F = [D[0], bottom];
  const G = [C[0], bottom];

  function motion(progress) {
    const p = Math.min(Math.max(progress, 0), 1);
    const dx = 6 * unit * p;
    const lift = p === 0 || p === 1 ? 0 : Math.sin(Math.PI * p);
    const dy = -(65 / 87) * unit * lift;
    return { dx, dy, lift };
  }
  return { A, B, C, D, F, G, motion };
}
