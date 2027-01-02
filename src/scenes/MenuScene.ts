import { GAME_TITLE } from '../config';
import { CoinCounter } from '../objects/CoinCounter';
import { Button } from '../ui/Button';
import { MenuScreen } from '../ui/MenuScreen';

const FIRST_BUTTON_Y = 210;
const BUTTON_GAP = 62;

// Main menu: layar pertama saat game dibuka.
export class MenuScene extends MenuScreen {
  protected readonly title = GAME_TITLE;

  constructor() {
    super('MenuScene');
  }

  protected build(centerX: number) {
    new CoinCounter(this, 28, 30);
    const items = [
      { text: 'Start', open: () => this.scene.start('GameScene', { levelIndex: 0, stageIndex: 0 }) },
      { text: 'Select Level', open: () => this.scene.start('LevelSelectScene') },
      { text: 'Options', open: () => this.scene.start('OptionsScene') },
      { text: 'High Score', open: () => this.scene.start('HighScoreScene') },
      { text: 'Credits', open: () => this.scene.start('CreditsScene') },
    ];
    items.forEach(({ text, open }, i) => {
      new Button(this, centerX, FIRST_BUTTON_Y + i * BUTTON_GAP, text, open);
    });
  }
}
