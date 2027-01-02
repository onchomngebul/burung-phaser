import * as Phaser from 'phaser';
import { Smoke } from './Smoke';

const LIFT = -1900; // dorongan ke atas selama ditahan (melawan gravitasi 900)
const MAX_SPEED_Y = 320; // batas kecepatan naik/turun

const DASH_SPEED = 700;
const DASH_TIME = 250; // lama melesat (ms)
const RETURN_SPEED = -120; // mundur pelan ke posisi awal setelah dash

const SAFE_TIME = 2000; // kebal setelah kena rintangan (ms)
const BLINK_TIME = 100; // kecepatan kedip saat kebal (ms)
const BOUNCE_SPEED = -320; // pantulan dari tanah

const HITBOX_WIDTH = 40;
const HITBOX_HEIGHT = 16;

// Burung: Container = GameObject kosong (parent), gambarnya jadi child.
export class Bird extends Phaser.GameObjects.Container {
  declare body: Phaser.Physics.Arcade.Body;
  private homeX: number; // posisi normal burung di layar
  private dashLeft = 0; // sisa waktu dash (ms)
  private safeLeft = 0; // sisa waktu kebal (ms)
  private smoke: Smoke;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y);
    this.homeX = x;
    this.smoke = new Smoke(scene, this, -28); // dibuat duluan = di belakang burung
    this.add(this.drawBird());
    this.setDepth(1); // di depan rintangan

    scene.add.existing(this); // tampilkan di scene
    this.setSize(HITBOX_WIDTH, HITBOX_HEIGHT); // paruh dan ekor tidak dihitung
    scene.physics.add.existing(this); // tambah "Rigidbody2D"
    this.body.setMaxVelocityY(MAX_SPEED_Y);
  }

  // Melesat ke depan. Baru bisa dipakai lagi setelah burung kembali ke posisi awal.
  dash() {
    if (this.x > this.homeX) return;
    this.dashLeft = DASH_TIME;
    this.body.setAllowGravity(false); // lurus, tidak jatuh selama dash
    this.body.setVelocity(DASH_SPEED, 0);
    this.smoke.start();
  }

  isSafe() {
    return this.safeLeft > 0;
  }

  // Lost one life: kebal sebentar supaya tidak langsung kena lagi.
  hurt() {
    this.safeLeft = SAFE_TIME;
  }

  bounce() {
    this.body.setVelocityY(BOUNCE_SPEED);
  }

  // Dipanggil saat kalah: batalkan dash, biarkan burung jatuh.
  stop() {
    this.safeLeft = 0;
    this.setAlpha(1);
    this.endDash();
    this.body.setVelocityX(0);
    this.body.setAccelerationY(0);
  }

  // isHolding = tombol sedang ditahan. Mirip AddForce selama Input.GetKey().
  fly(isHolding: boolean, delta: number) {
    this.updateSafeTime(delta);

    if (this.dashLeft > 0) {
      this.dashLeft -= delta;
      this.body.setAccelerationY(0);
      if (this.dashLeft <= 0) this.endDash();
      return;
    }

    this.body.setAccelerationY(isHolding ? LIFT : 0);

    // Sudah kembali ke posisi awal: berhenti mundur.
    if (this.x <= this.homeX) {
      this.x = this.homeX;
      this.body.setVelocityX(0);
    }
  }

  // Tetap dipanggil walau sudah kalah, supaya burung terlihat jatuh.
  update() {
    // Hidung mengikuti arah gerak.
    this.angle = Phaser.Math.Clamp(this.body.velocity.y / 10, -25, 30);

    // Batas atas layar.
    if (this.y < HITBOX_HEIGHT) {
      this.y = HITBOX_HEIGHT;
      this.body.setVelocityY(0);
    }
  }

  // Berkedip selama masih kebal.
  private updateSafeTime(delta: number) {
    this.safeLeft = Math.max(0, this.safeLeft - delta);
    const isDim = Math.floor(this.safeLeft / BLINK_TIME) % 2 === 1;
    this.setAlpha(isDim ? 0.35 : 1);
  }

  private endDash() {
    this.dashLeft = 0;
    this.body.setAllowGravity(true);
    this.body.setVelocityX(RETURN_SPEED);
    this.smoke.stop();
  }

  // Titik (0,0) = tengah burung.
  private drawBird() {
    const g = this.scene.add.graphics();
    g.fillStyle(0xb8432f).fillTriangle(-18, 0, -35, -7, -32, 5); // ekor
    g.fillStyle(0xc94f3a).fillEllipse(0, 0, 48, 18); // badan, sisi gelap
    g.fillStyle(0xe8674f).fillEllipse(0, -1.5, 46, 14); // badan, sisi terang
    g.fillStyle(0xf7c948).fillTriangle(21, -4, 34, 1, 21, 4); // paruh
    g.fillStyle(0x222222).fillCircle(15, -3, 2); // mata
    g.fillStyle(0x9c3626).fillTriangle(6, -2, -8, -2, -20, 9); // sayap
    return g;
  }
}
