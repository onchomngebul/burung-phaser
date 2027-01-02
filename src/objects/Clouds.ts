import * as Phaser from 'phaser';
import type { CloudColors } from '../levels';
import { Lightning, type StormSource } from './Lightning';

const STORM_COLORS: CloudColors = { main: 0x5d6675, shade: 0x4a5261 };
const BOLT_OFFSET = 14; // petir keluar dari perut awan
const CLOUD_HALF_WIDTH = 45;

const CLOUD_SPACING = 115; // jarak rata-rata antar awan (px)

// Awan latar. Awannya sendiri aman, yang berbahaya cuma petirnya.
export class Clouds {
  readonly lightning: Lightning;
  private clouds: StormSource[];

  constructor(
    private scene: Phaser.Scene,
    private speed: number,
    private colors: CloudColors,
    private stormChance: number,
    private stormColors = STORM_COLORS,
  ) {
    this.lightning = new Lightning(scene, speed);

    // Jumlah awan mengikuti lebar layar. Awan awal selalu awan biasa.
    const width = scene.scale.width;
    const count = Math.ceil(width / CLOUD_SPACING);
    this.clouds = Array.from({ length: count }, (_, i) => {
      const shape = scene.add.graphics({
        x: ((i + 0.5) * width) / count,
        y: Phaser.Math.Between(60, 260),
      });
      shape.setScale(Phaser.Math.FloatBetween(0.6, 1));
      this.drawCloud(shape, false);
      return { shape, isStorm: false, strikeIn: 0 };
    });
  }

  // delta = Time.deltaTime, tapi satuannya milidetik.
  update(delta: number) {
    for (const cloud of this.clouds) {
      cloud.shape.x += this.speed * (delta / 1000);
      if (cloud.shape.x < -CLOUD_HALF_WIDTH) this.recycle(cloud);
      if (cloud.isStorm) this.lightning.charge(cloud, BOLT_OFFSET, delta);
    }
  }

  // Awan yang keluar dipakai ulang dari kanan (object pooling sederhana).
  private recycle(cloud: StormSource) {
    this.lightning.roll(cloud, this.stormChance);
    cloud.shape.setScale(cloud.isStorm ? 1 : Phaser.Math.FloatBetween(0.6, 1));
    cloud.shape.setPosition(
      this.scene.scale.width + CLOUD_HALF_WIDTH,
      cloud.isStorm ? Phaser.Math.Between(80, 110) : Phaser.Math.Between(60, 260),
    );
    this.drawCloud(cloud.shape, cloud.isStorm);
  }

  private drawCloud(g: Phaser.GameObjects.Graphics, isStorm: boolean) {
    const { main, shade } = isStorm ? this.stormColors : this.colors;
    g.clear();
    g.fillStyle(main);
    g.fillCircle(-18, 2, 13);
    g.fillCircle(2, -5, 18);
    g.fillCircle(22, 3, 12);
    g.fillRoundedRect(-38, 0, 76, 16, 8);
    // Perut awan sedikit lebih gelap.
    g.fillStyle(shade).fillRoundedRect(-38, 9, 76, 7, 3.5);
  }
}
