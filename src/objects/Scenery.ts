import * as Phaser from 'phaser';
import type { Background } from '../backgrounds/layer';

type MovingLayer = { shape: Phaser.GameObjects.Graphics; speed: number };

// Moves the background layers (paralaks). Gambarnya ada di src/backgrounds/.
export class Scenery {
  private layers: MovingLayer[];
  private width: number;

  constructor(scene: Phaser.Scene, groundTop: number, groundSpeed: number, background: Background) {
    this.width = scene.scale.width;
    this.layers = background(this.width).map(({ factor, draw }) => {
      const shape = scene.add.graphics({ x: 0, y: groundTop });
      // Tiga salinan supaya gambar di tepi layar tidak terpotong saat looping.
      for (const left of [-this.width, 0, this.width]) draw(shape, left);
      return { shape, speed: groundSpeed * factor };
    });
  }

  // Tiap lapisan digeser dengan kecepatannya sendiri, lalu looping.
  update(delta: number) {
    for (const layer of this.layers) {
      layer.shape.x = (layer.shape.x + layer.speed * (delta / 1000)) % this.width;
    }
  }
}
