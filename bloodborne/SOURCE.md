# Bloodborne Save Editor — Source & License

## Source code

The Bloodborne save editor published in this folder is built from the
corresponding source code in **`bloodborne-src/` in this repository**
(`MVaisal/savegame-editors`).

Provenance of that source:

- Imported from `MVaisal/Bloodborne-save-editor`, branch `web-frontend-kiko`,
  commit `2d6d4dd8a79abad31ccba88105caf02c6fdf237e` (parent
  `1bb4ba6c8496dc211c629dc2c17248602e64253a`, the `web-wasm-core` snapshot).
- Upstream project: https://github.com/Noxde/Bloodborne-save-editor by Noxde
  and contributors.

## License

The Bloodborne save editor is free software licensed under the
**GNU General Public License v3.0 (GPL-3.0)** — see the full license text in
[LICENSE](LICENSE) in this folder. The WASM/JS build artifacts served from
this folder are a distribution of that GPL-licensed code, which is why this
license and source notice are kept alongside them.

Note: the rest of this site (savegame-editors) is a separate work, originally
by Marc Robledo, under its own license; the GPL-3.0 terms in this folder apply
only to the Bloodborne editor.

## Rebuilding

The web build is produced by the GitHub Actions workflow
`.github/workflows/build-bloodborne.yml` in this repository. The workflow
builds from `bloodborne-src/` in this repo; it checks out
`MVaisal/Bloodborne-save-editor@web-frontend-kiko` only to fetch binary assets
that are not stored here (`public/` images, the `testsave0` smoke fixture, and
`assets/icon.png` for the thumbnail).

To rebuild manually:

1. Copy `public/` and `src-tauri/saves/testsave0` from
   `MVaisal/Bloodborne-save-editor@web-frontend-kiko` into `bloodborne-src/`
   (`public/` as-is, the fixture as `tests/fixtures/testsave0`).
2. Install Node.js 24 and Rust (stable) with the `wasm32-unknown-unknown`
   target and `wasm-pack`.
3. In `bloodborne-src/`, run `bash scripts/build-wasm.sh`, `npm ci`,
   `node scripts/smoke-web.mjs`, and `npm run build:web`.
4. Copy the contents of `bloodborne-src/dist-web/` into this `bloodborne/`
   folder, keeping `LICENSE`, `SOURCE.md`, and `thumb.jpg` in place.
