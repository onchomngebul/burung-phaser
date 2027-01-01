import * as Phaser from 'phaser';
import { GameScene } from './scenes/GameScene';

// Konfigurasi game: mirip "Project Settings" di Unity.
new Phaser.Game({
  type: Phaser.AUTO, // pakai WebGL, fallback ke Canvas
  width: 1138, // lebar awal; disesuaikan dengan browser di GameScene
  height: 640,
  backgroundColor: '#70c5ce',
  scale: {
    mode: Phaser.Scale.FIT, // muat ke ukuran layar, rasio tetap
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  disableContextMenu: true, // klik kanan dipakai untuk dash
  physics: {
    default: 'arcade',
    arcade: { gravity: { x: 0, y: 900 }, debug: false },
  },
  scene: [GameScene], // daftar Scene, yang pertama langsung jalan
});
