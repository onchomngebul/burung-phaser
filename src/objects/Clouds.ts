import * as Phaser from 'phaser';
import type { CloudColors } from '../levels';
import { Lightning } from './Lightning';

const STORM_COLORS: CloudColors = { main: 0x5d6675, shade: 0x4a5261 };
const STORM_CHANCE = 0.1; // 10% awan baru jadi awan petir
const STRIKE_INTERVAL = 2000; // jeda antar sambaran (ms)
const WARNING_TIME = 500; // awan berkedip dulu sebelum menyambar (ms)
const CLOUD_HALF_WIDTH = 45;

const CLOUD_SPACING = 115; // jarak rata-rata antar awan (px)

type Cloud = {
  shape: Phaser.GameObjects.Graphics;
  isStorm: boolean;
  strikeIn: number; // sisa waktu sampai sambaran berikutnya (ms)
};

// Awan latar. Awannya sendiri aman, yang berbahaya cuma petirnya.
export class Clouds {
  readonly lightning: Lightning;
  private clouds: Cloud[];

  constructor(
    private scene: Phaser.Scene,
    private speed: number,
    private colors: CloudColors,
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
      if (cloud.isStorm) this.updateStorm(cloud, delta);
    }
  }

  // Awan yang keluar dipakai ulang dari kanan (object pooling sederhana).
  private recycle(cloud: Cloud) {
    cloud.isStorm = Math.random() < STORM_CHANCE;
    cloud.strikeIn = STRIKE_INTERVAL;
    cloud.shape.setAlpha(1);
    cloud.shape.setScale(cloud.isStorm ? 1 : Phaser.Math.FloatBetween(0.6, 1));
    cloud.shape.setPosition(
      this.scene.scale.width + CLOUD_HALF_WIDTH,
      cloud.isStorm ? Phaser.Math.Between(80, 110) : Phaser.Math.Between(60, 260),
    );
    this.drawCloud(cloud.shape, cloud.isStorm);
  }

  private updateStorm(cloud: Cloud, delta: number) {
    cloud.strikeIn -= delta;

    // Berkedip sebagai peringatan.
    const isWarning = cloud.strikeIn < WARNING_TIME;
    const isDim = isWarning && Math.floor(cloud.strikeIn / 80) % 2 === 0;
    cloud.shape.setAlpha(isDim ? 0.5 : 1);

    if (cloud.strikeIn <= 0) {
      this.lightning.strike(cloud.shape.x, cloud.shape.y + 14);
      cloud.strikeIn = STRIKE_INTERVAL;
      cloud.shape.setAlpha(1);
    }
  }

  private drawCloud(g: Phaser.GameObjects.Graphics, isStorm: boolean) {
    const { main, shade } = isStorm ? STORM_COLORS : this.colors;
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
