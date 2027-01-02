import * as Phaser from 'phaser';
import { GAME_HEIGHT } from './config';
import { CreditsScene } from './scenes/CreditsScene';
import { GameScene } from './scenes/GameScene';
import { HighScoreScene } from './scenes/HighScoreScene';
import { LevelSelectScene } from './scenes/LevelSelectScene';
import { MenuScene } from './scenes/MenuScene';
import { OptionsScene } from './scenes/OptionsScene';
import { StageSelectScene } from './scenes/StageSelectScene';

// Konfigurasi game: mirip "Project Settings" di Unity.
new Phaser.Game({
  type: Phaser.AUTO, // pakai WebGL, fallback ke Canvas
  width: 1138, // lebar awal; disesuaikan dengan browser di tiap scene
  height: GAME_HEIGHT,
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
  // Scene list, mirip Build Settings di Unity: yang pertama langsung jalan.
  scene: [
    MenuScene,
    LevelSelectScene,
    StageSelectScene,
    OptionsScene,
    HighScoreScene,
    CreditsScene,
    GameScene,
  ],
});
