import * as Phaser from 'phaser';

const TEXTURE = 'smoke';
const RADIUS = 8;
const INTERVAL = 18; // jeda antar kepulan (ms), makin kecil = makin tebal

// Asap dash: Particle Emitter, mirip Particle System di Unity.
export class Smoke {
  private emitter: Phaser.GameObjects.Particles.ParticleEmitter;

  constructor(scene: Phaser.Scene, target: Phaser.GameObjects.Container, offsetX: number) {
    this.createTexture(scene);

    // Nilai { start, end } berubah pelan selama umur partikel.
    this.emitter = scene.add.particles(0, 0, TEXTURE, {
      lifespan: 450, // umur tiap kepulan (ms)
      frequency: INTERVAL,
      speedX: { min: -160, max: -60 },
      speedY: { min: -25, max: 25 },
      scale: { start: 0.5, end: 1.5 }, // membesar
      alpha: { start: 0.6, end: 0 }, // memudar
      emitting: false,
    });
    this.emitter.startFollow(target, offsetX, 0);
    this.emitter.setDepth(1); // sejajar burung, di depan rintangan
  }

  start() {
    this.emitter.start();
  }

  // Berhenti mengeluarkan asap, sisa asapnya memudar sendiri.
  stop() {
    this.emitter.stop();
  }

  // Partikel butuh texture, jadi lingkaran putih digambar sekali lalu disimpan.
  private createTexture(scene: Phaser.Scene) {
    if (scene.textures.exists(TEXTURE)) return;
    const g = scene.add.graphics();
    g.fillStyle(0xffffff).fillCircle(RADIUS, RADIUS, RADIUS);
    g.generateTexture(TEXTURE, RADIUS * 2, RADIUS * 2);
    g.destroy();
  }
}
