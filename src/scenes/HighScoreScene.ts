import { DEFAULT_LIVES, LEVELS } from '../levels';
import { Lives } from '../objects/Lives';
import { getRecords } from '../save';
import { MenuScreen } from '../ui/MenuScreen';

const PANEL_WIDTH = 350;
const FIRST_ROW_Y = 200;
const ROW_GAP = 56;

// Best result of every level: poin dan sisa nyawa.
export class HighScoreScene extends MenuScreen {
  protected readonly title = 'HIGH SCORE';

  constructor() {
    super('HighScoreScene');
  }

  protected build(centerX: number) {
    this.addPanel(centerX, FIRST_ROW_Y + ROW_GAP * 2, PANEL_WIDTH, ROW_GAP * 5 + 20);

    const left = centerX - PANEL_WIDTH / 2 + 18;
    getRecords().forEach(({ points, hearts }, i) => {
      const { name, target, lives = DEFAULT_LIVES } = LEVELS[i];
      const y = FIRST_ROW_Y + i * ROW_GAP;
      this.addText(left, y, `${i + 1}. ${name}`, 17).setOrigin(0, 0.5);
      this.addText(centerX + 48, y, `${points}/${target}`, 17);

      // Same hearts as in the game: Lives dipakai ulang di sini.
      new Lives(this, centerX + 98, y, lives, hearts);
    });
    this.addBack(centerX);
  }
}
