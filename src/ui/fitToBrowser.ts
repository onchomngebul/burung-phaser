import * as Phaser from 'phaser';
import { GAME_HEIGHT } from '../config';

const MIN_WIDTH = 360; // kalau jendela browser sangat sempit

// Height is always 640, lebarnya mengikuti bentuk jendela browser.
export function getBrowserWidth(scene: Phaser.Scene) {
  const { width, height } = scene.scale.parentSize;
  return Math.max(MIN_WIDTH, Math.round((GAME_HEIGHT * width) / height));
}

export function fitToBrowser(scene: Phaser.Scene) {
  scene.scale.setGameSize(getBrowserWidth(scene), GAME_HEIGHT);
}
