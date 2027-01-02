import * as Phaser from 'phaser';

// One background layer. Satu lapisan latar.
export type Layer = {
  factor: number; // speed vs ground: small = far away (terasa jauh)
  draw: (g: Phaser.GameObjects.Graphics, left: number) => void; // y = 0 is the ground
};

// Every background file exports one function like this.
export type Background = (width: number) => Layer[];

export type Item = { x: number; size: number };

// Spread items across the screen. Posisi dan ukurannya sedikit acak.
export function scatter(width: number, spacing: number, minSize: number, maxSize: number): Item[] {
  const count = Math.ceil(width / spacing);
  const gap = width / count;
  return Array.from({ length: count }, (_, i) => ({
    x: (i + Phaser.Math.FloatBetween(0.3, 0.7)) * gap,
    size: Phaser.Math.Between(minSize, maxSize),
  }));
}
