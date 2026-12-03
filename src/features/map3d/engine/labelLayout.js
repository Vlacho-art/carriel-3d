/** Elige qué nombres caben sin montarse entre sí ni sobre otro marcador. */
const overlaps = (a, b) =>
  a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

export const boxAt = (x, y, width, height) => ({
  left: x - width / 2,
  right: x + width / 2,
  top: y - height / 2,
  bottom: y + height / 2,
});

export function freeLabels(candidates, obstacles, limit) {
  const taken = [...obstacles];
  const chosen = [];
  candidates.some((candidate) => {
    if (!taken.some((box) => overlaps(box, candidate.box))) {
      taken.push(candidate.box);
      chosen.push(candidate);
    }
    return chosen.length >= limit;
  });
  return chosen;
}
