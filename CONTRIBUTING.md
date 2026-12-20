# Contributing to tuna-fonts

Thanks for wanting to help. Bug reports, translations and fixes are very welcome.

## Before you start

- **Bugs:** [open an issue](https://github.com/atunfrito/tuna-fonts/issues/new/choose) with your version, Windows version and steps to reproduce.
- **New features:** open an issue first and wait for a reply before writing code. tuna-fonts tries to stay small and simple, so not every good idea fits, and it's a shame to lose work on a pull request that can't be merged.
- **Translations:** fixes to the existing languages are always welcome. For a new language, open an issue first.

## Pull requests

- Keep them small and focused on one thing.
- Run `npm run vite:build` and `cargo test` (in `src-tauri`) before sending.
- **Test it in the real app** (`npm run dev`), not only with unit tests, and say in the pull request what you tried.
- If you change or add text, update the five languages in `src/i18n` (if you don't speak one, say so and it will be translated).
- No telemetry, accounts or network calls beyond the ones the app already makes.
- If you use AI tools, that's fine, but review and test the result yourself.

---

**En español:** los fallos, traducciones y arreglos son bienvenidos. Para una función nueva, abre antes un issue y espera respuesta: la app intenta ser pequeña y no todo encaja. En los pull requests, que sean pequeños, pruébalos en la app real y cuenta qué has probado.
