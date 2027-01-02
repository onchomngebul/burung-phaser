import { getStage, LEVELS } from '../levels';
import { getRecords } from '../save';
import { MenuScreen } from '../ui/MenuScreen';

const PANEL_WIDTH = 350;
const HEADER_Y = 172;
const FIRST_ROW_Y = 220;
const ROW_GAP = 52;
const FIRST_COLUMN_X = -2; // kolom stage 1, dihitung dari tengah layar
const COLUMN_GAP = 38;
const DONE_COLOR = '#ffd23f';

// Best points of every stage: baris = level, kolom = stage.
export class HighScoreScene extends MenuScreen {
  protected readonly title = 'HIGH SCORE';

  constructor() {
    super('HighScoreScene');
  }

  protected build(centerX: number) {
    this.addPanel(centerX, 315, PANEL_WIDTH, 350);
    const left = centerX - PANEL_WIDTH / 2 + 14;
    const columnX = (stage: number) => centerX + FIRST_COLUMN_X + stage * COLUMN_GAP;

    this.addText(left, HEADER_Y, 'Stage', 15).setOrigin(0, 0.5);
    getRecords().forEach((stages, level) => {
      const y = FIRST_ROW_Y + level * ROW_GAP;
      this.addText(left, y, `${level + 1}. ${LEVELS[level].name}`, 15).setOrigin(0, 0.5);

      stages.forEach(({ points }, stage) => {
        if (level === 0) this.addText(columnX(stage), HEADER_Y, `${stage + 1}`, 15);
        const text = this.addText(columnX(stage), y, `${points}`, 15);
        if (points >= getStage(level, stage).target) text.setColor(DONE_COLOR);
      });
    });
    this.addText(centerX, 472, 'Kuning = stage selesai', 13);
    this.addBack(centerX);
  }
}
