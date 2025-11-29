# AGENTS
1. **Setup**: run `npm install` (Node 18+ ESM).
2. **Dev server**: `npx pad start`.
3. **Stop/Restart**: `npx pad stop` / `npx pad restart`.
4. **Open pad**: `npx pad open path/to/file.webc` auto-starts server.
5. **Linting**: no configured tool; keep code eslint-friendly (tsserver defaults: 4 spaces, semicolons).
6. **Tests**: `npm test` currently fails by design; add Node tests soon.
7. **Single test**: once tests exist, run `node --test path/to/file.test.js`.
8. **Imports**: ESM only; order node built-ins -> dependencies -> relative modules.
9. **Paths/config**: derive with `fileURLToPath` + `path.join`/`env-paths`; avoid string concatenation.
10. **Async**: prefer async/await with top-level awaits; never mix callbacks with promises.
11. **Formatting**: 4-space indent, 100-char soft wrap, blank lines between logical blocks.
12. **Types**: validate config numbers/paths before use; treat CLI args as untrusted.
13. **Naming**: camelCase for vars/functions, PascalCase for classes, UPPER_SNAKE for shared consts.
14. **Modules**: default-export service objects; prefix private helpers with a leading underscore.
15. **Errors**: wrap fs/network I/O in try/catch, log actionable context, return early on failure.
16. **Logging**: use console.log for status and console.error for faults; keep logs minimal unless verbose.
17. **WebC**: keep renderer template sanitized; feed data via `indexC.compile({ data })`.
19. **Conventions**: keep modules focused (CLI, config, renderer) and avoid dead code.
