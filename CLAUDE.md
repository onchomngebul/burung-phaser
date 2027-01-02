# Flappy Bird (Phaser practice)

General rules: workspace root `CLAUDE.md`.
Requirements: `docs/brainstorms/2027-01-01-flappy-bird-requirements.md`. Cheatsheet: `CATATAN.md`.

- `npm run dev` (port 5173), `npm run build`
- `src/main.ts`: game config. `src/scenes/GameScene.ts`: wires objects, collisions, input, game over.
- `src/levels.ts`: data for 5 levels (name, target points, colors, background). `src/backgrounds/`: one drawing file per level theme.
- `src/objects/`: one file per object (`Bird`, `Pipes`, `Tentacle`, `Eagles`, `Meteors`, `Clouds`, `Lightning`, `Scenery`, `Ground`, `Smoke`, `Score`, `Lives`). Keep object logic out of the scene.

## Progress (update after each topic/feature)
- Code done (beyond the original requirements doc): fills the browser width (height fixed at 640, width set in `GameScene.fitToBrowser()` on each start), hold left click/Space to glide up, right click to dash with smoke, bottom-only pipes, tentacles in 20% of pipes, eagles, meteors, 10% storm clouds with lightning, parallax scenery, score, restart, 5 levels (forest 20, mountain 30, beach 40, city 50, space 60 points; score restarts at 0 in each level, 3 lives per level via `DEFAULT_LIVES`, 2 s safe time after a hit, no lives left repeats the same level). Art is simple shapes drawn in code with Graphics (no image files).
- Learned: VS Code, TS vs C#, flow `index.html` → `main.ts` → `GameScene` → `create()` → `update()`.
- Next: explain hold control (acceleration vs gravity), then spawner + group + overlap, tween (tentacle), parallax, levels (data vs code).
