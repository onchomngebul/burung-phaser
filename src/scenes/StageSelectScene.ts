import { DEFAULT_LIVES, getStage, getStageName, LEVELS } from '../levels';
import { Lives } from '../objects/Lives';
import { getRecords } from '../save';
import { Button } from '../ui/Button';
import { MenuScreen } from '../ui/MenuScreen';

const FIRST_BUTTON_Y = 180;
const BUTTON_GAP = 62;
const HEARTS_X = 86; // jarak hati dari tengah tombol

// Choose a stage of one level. Semua stage terbuka.
export class StageSelectScene extends MenuScreen {
  protected title = '';
  private levelIndex = 0;

  constructor() {
    super('StageSelectScene');
  }

  // Data dikirim dari LevelSelectScene.
  init(data: { levelIndex: number }) {
    this.levelIndex = data.levelIndex;
    this.title = LEVELS[this.levelIndex].name.toUpperCase();
  }

  protected build(centerX: number) {
    const level = this.levelIndex;
    getRecords()[level].forEach(({ points, hearts }, stage) => {
      const y = FIRST_BUTTON_Y + stage * BUTTON_GAP;
      const label = `${getStageName(level, stage)}  ${points}/${getStage(level, stage).target}`;
      const play = () => this.scene.start('GameScene', { levelIndex: level, stageIndex: stage });
      new Button(this, centerX, y, label, play, 340);
      new Lives(this, centerX + HEARTS_X, y, LEVELS[level].lives ?? DEFAULT_LIVES, hearts);
    });
    this.addBack(centerX, 'LevelSelectScene');
  }
}
