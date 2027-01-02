import { scatter, type Background } from './layer';

// Level 1: hutan pinus, pohon, semak.
export const forest: Background = (width) => {
  const pines = scatter(width, 24, 135, 175);
  const trees = scatter(width, 95, 80, 130);
  const bushes = scatter(width, 80, 38, 64);

  // Order: far to near (jauh ke dekat).
  return [
    {
      factor: 0.12,
      draw: (g, left) => {
        g.fillStyle(0x8fcbc4).fillRect(left, -100, width, 100);
        for (const { x, size } of pines) {
          g.fillTriangle(left + x - 20, -95, left + x + 20, -95, left + x, -size);
        }
      },
    },
    {
      factor: 0.4,
      draw: (g, left) => {
        for (const { x, size } of trees) {
          g.fillStyle(0x8a9a86).fillRect(left + x - 4, -size + 20, 8, size - 20);
          g.fillStyle(0x6fb5a0).fillEllipse(left + x, -size, 52, 66);
        }
      },
    },
    {
      factor: 0.65,
      draw: (g, left) => {
        g.fillStyle(0x5aa586);
        for (const { x, size } of bushes) {
          g.fillEllipse(left + x, 0, size, size * 0.8);
          g.fillEllipse(left + x + size * 0.4, 0, size * 0.8, size * 0.5);
        }
      },
    },
  ];
};
