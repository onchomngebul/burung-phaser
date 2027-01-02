import * as Phaser from 'phaser';
import { Lightning, type StormSource } from './Lightning';

const SPACING = 130; // jarak rata-rata antar asteroid (px)
const MIN_Y = 60;
const MAX_Y = 260;
const MIN_RADIUS = 10;
const MAX_RADIUS = 26; // asteroid petir selalu sebesar ini
const MAX_SPIN = 25; // putaran paling cepat (derajat per detik)
const CORNERS = 9; // jumlah sudut batu

const COLORS = { rock: 0x6f6c86, crater: 0x56536d };
const STORM_COLORS = { rock: 0x7a5fc0, crater: 0xffe45c }; // ungu dengan kawah kuning

type Asteroid = StormSource & { spin: number }; // StormSource + satu data lagi

// Background asteroids for space, pengganti awan. Batunya aman, yang berbahaya cuma petirnya.
export class Asteroids {
  readonly lightning: Lightning;
  private asteroids: Asteroid[];

  constructor(
    private scene: Phaser.Scene,
    private speed: number,
    private stormChance: number,
  ) {
    this.lightning = new Lightning(scene, speed);

    // Asteroid awal selalu yang biasa, sama seperti awan.
    const width = scene.scale.width;
    const count = Math.ceil(width / SPACING);
    this.asteroids = Array.from({ length: count }, (_, i) => {
      const x = ((i + 0.5) * width) / count;
      const shape = scene.add.graphics({ x, y: Phaser.Math.Between(MIN_Y, MAX_Y) });
      this.drawAsteroid(shape, false);
      return { shape, isStorm: false, strikeIn: 0, spin: Phaser.Math.FloatBetween(-MAX_SPIN, MAX_SPIN) };
    });
  }

  update(delta: number) {
    const seconds = delta / 1000;
    for (const asteroid of this.asteroids) {
      asteroid.shape.x += this.speed * seconds;
      asteroid.shape.angle += asteroid.spin * seconds; // mirip transform.Rotate()
      if (asteroid.shape.x < -MAX_RADIUS) this.recycle(asteroid);
      if (asteroid.isStorm) this.lightning.charge(asteroid, MAX_RADIUS, delta);
    }
  }

  // Keluar di kiri, dipakai ulang dari kanan dengan bentuk baru.
  private recycle(asteroid: Asteroid) {
    this.lightning.roll(asteroid, this.stormChance);
    asteroid.shape.setPosition(
      this.scene.scale.width + MAX_RADIUS,
      asteroid.isStorm ? Phaser.Math.Between(80, 110) : Phaser.Math.Between(MIN_Y, MAX_Y),
    );
    this.drawAsteroid(asteroid.shape, asteroid.isStorm);
  }

  private drawAsteroid(g: Phaser.GameObjects.Graphics, isStorm: boolean) {
    const radius = isStorm ? MAX_RADIUS : Phaser.Math.Between(MIN_RADIUS, MAX_RADIUS);
    const { rock, crater } = isStorm ? STORM_COLORS : COLORS;

    // Points around a circle, jaraknya diacak supaya bentuknya tidak rata.
    const points = Array.from({ length: CORNERS }, (_, i) => {
      const angle = (i / CORNERS) * Math.PI * 2;
      const distance = radius * Phaser.Math.FloatBetween(0.75, 1);
      return new Phaser.Math.Vector2(Math.cos(angle) * distance, Math.sin(angle) * distance);
    });

    g.clear();
    g.fillStyle(rock).fillPoints(points, true);
    g.fillStyle(crater); // kawah kecil
    g.fillCircle(-radius * 0.3, -radius * 0.2, radius * 0.24);
    g.fillCircle(radius * 0.3, radius * 0.1, radius * 0.17);
    g.fillCircle(-radius * 0.05, radius * 0.42, radius * 0.13);
  }
}
