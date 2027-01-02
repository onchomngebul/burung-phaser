import { scatter, type Background } from './layer';

// Level 5: bintang, planet, dan bukit bulan.
export const space: Background = (width) => {
  const stars = scatter(width, 11, 20, 570); // size = tinggi bintang dari tanah
  const planets = scatter(width, 460, 24, 46);
  const hills = scatter(width, 170, 60, 120);
  const rocks = scatter(width, 130, 24, 46);

  return [
    {
      factor: 0.02,
      draw: (g, left) => {
        g.fillStyle(0xffffff, 0.8);
        stars.forEach(({ x, size }, i) => g.fillCircle(left + x, -size, i % 5 === 0 ? 2 : 1));
      },
    },
    {
      factor: 0.06,
      draw: (g, left) => {
        planets.forEach(({ x, size }, i) => {
          const y = -250 - (i % 2) * 90;
          const hasRing = i % 2 === 0;
          if (hasRing) g.fillStyle(0xd9c7a0, 0.6).fillEllipse(left + x, y, size * 3.4, size * 0.7);
          g.fillStyle(hasRing ? 0xd98f6a : 0x6fa8c9).fillCircle(left + x, y, size);
          g.fillStyle(0xffffff, 0.15).fillCircle(left + x - size * 0.25, y - size * 0.25, size * 0.6);
        });
      },
    },
    {
      factor: 0.3,
      draw: (g, left) => {
        g.fillStyle(0x4c5184);
        for (const { x, size } of hills) g.fillEllipse(left + x, 0, size * 3, size * 1.5);
      },
    },
    {
      factor: 0.65,
      draw: (g, left) => {
        g.fillStyle(0x6d719c);
        for (const { x, size } of rocks) g.fillEllipse(left + x, 0, size * 1.8, size);
      },
    },
  ];
};
