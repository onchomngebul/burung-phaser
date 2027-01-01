# Flappy Bird (Phaser practice)

General rules: workspace root `CLAUDE.md`.
Requirements: `docs/brainstorms/2027-01-01-flappy-bird-requirements.md`. Cheatsheet: `CATATAN.md`.

- `npm run dev` (port 5173), `npm run build`
- `src/main.ts`: game config. `src/scenes/GameScene.ts`: wires objects, collisions, input, game over.
- `src/objects/`: one file per object (`Bird`, `Pipes`, `Tentacle`, `Eagles`, `Meteors`, `Clouds`, `Lightning`, `Scenery`, `Ground`, `Smoke`, `Score`). Keep object logic out of the scene.

## Progress (update after each topic/feature)
- Code done (beyond the original requirements doc): fills the browser width (height fixed at 640, width set in `GameScene.fitToBrowser()` on each start), hold left click/Space to glide up, right click to dash with smoke, bottom-only pipes, tentacles in 20% of pipes, eagles, meteors, 10% storm clouds with lightning, parallax scenery, score, restart. Art is simple shapes drawn in code with Graphics (no image files).
- Learned: VS Code, TS vs C#, flow `index.html` → `main.ts` → `GameScene` → `create()` → `update()`.
- Next: explain hold control (acceleration vs gravity), then spawner + group + overlap, tween (tentacle), parallax.
