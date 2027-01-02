# Buch Bird (Phaser practice, folder name is still `01-flappy-bird`)

General rules: workspace root `CLAUDE.md`.
Requirements: `docs/brainstorms/2027-01-01-flappy-bird-requirements.md`. Cheatsheet: `CATATAN.md`.

- `npm run dev` (port 5173), `npm run build`
- `src/main.ts`: game config. `src/scenes/GameScene.ts`: wires objects, collisions, input, game over.
- `src/scenes/`: `MenuScene` (first), `LevelSelectScene`, `OptionsScene`, `HighScoreScene`, `CreditsScene`, all extend `src/ui/MenuScreen.ts`. `src/ui/`: `Button`, `fitToBrowser`.
- `src/config.ts`: shared numbers. `src/save.ts`: records, options and coins in localStorage.
- `src/levels.ts`: data for 5 levels (name, target points, speed, max pipe height, meteors, colors, background). `src/backgrounds/`: one drawing file per level theme.
- `src/objects/`: one file per object (`Bird`, `Pipes`, `Tentacle`, `Eagles`, `Meteors`, `Clouds`, `Lightning`, `Asteroids`, `Scenery`, `Ground`, `Smoke`, `Coins`, `CoinCounter`, `Score`, `Lives`). Keep object logic out of the scene.

## Progress (update after each topic/feature)
- Code done (beyond the original requirements doc): fills the browser width (height fixed at 640, width set in `fitToBrowser()` when a scene starts), hold left click/Space to glide up, right click to dash with smoke, bottom-only pipes (height 100 px up to `maxPipeHeight` per level: 280, 320, 370, 340, 370; always 225 px apart), scroll speed per level (150, 170, 190, 210, 230 px/s), tentacles in 20% of pipes, gold coins above 80% of all pipes, tentacle pipes too (separate resource from score, total is saved at once, for upgrades later; nothing to spend on yet), eagles, meteors (only levels with `meteors: true`: 4 and 5), storm clouds with lightning (`stormChance` per level: 5, 10, 15, 20, 25%; space has asteroids in place of clouds, some strike lightning too), parallax scenery, score, restart, 5 levels (forest 20, beach 30, city 40, volcano 50, space 60 points; score restarts at 0 in each level, 3 lives per level via `DEFAULT_LIVES`, 2 s safe time after a hit, no lives left repeats the same level), main menu with Select Level (all open), Options (fullscreen, show hitbox, clear records), High Score (best points and hearts per level), Credits, Esc to go to menu. Art is simple shapes drawn in code with Graphics (no image files).
- Learned: VS Code, TS vs C#, flow `index.html` → `main.ts` → `GameScene` → `create()` → `update()`.
- Next: explain hold control (acceleration vs gravity), then spawner + group + overlap, tween (tentacle), parallax, levels (data vs code), menu scenes (scene flow, inheritance, localStorage).
