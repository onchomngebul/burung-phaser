# Flappy Bird (Phaser practice)

General rules: workspace root `CLAUDE.md`.
Requirements: `docs/brainstorms/2027-01-01-flappy-bird-requirements.md`. Cheatsheet: `CATATAN.md`.

- `npm run dev` (port 5173), `npm run build`
- `src/main.ts`: game config. `src/scenes/GameScene.ts`: wires objects, collisions, input, game over.
- `src/objects/`: one file per object (`Bird.ts`, `Pipes.ts`, `Score.ts`). Keep object logic out of the scene.

## Progress (update after each topic/feature)
- Code done: gravity, flap, ground collision, restart, pipes, pipe collision, score (R1-R5 complete).
- Learned: VS Code, TS vs C#, flow `index.html` → `main.ts` → `GameScene` → `create()` → `update()`.
- Next: explain gravity, flap, collision, then pipes (group, overlap, timer) and score.
