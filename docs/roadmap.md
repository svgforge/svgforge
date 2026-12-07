# Roadmap

## 4.0

4.0 is the last major release of svgforge: additive features plus non-breaking deprecations (the old callback API and the `./utils` export stay available). New development happens in [svgforge-ng](https://github.com/svgforge/svgforge-ng). Remaining polish before release: test coverage for new features, docs alignment, and final review of new public behavior (manifest format, config validation strictness, CLI flags).

## Decisions

- File and class names stay as they are; the `svg-sprite` prefix is documented in `docs/conventions.md`.
- Default export stays a factory, matching upstream `svg-sprite`.
- Internal renames are patch-level: the `exports` map has no wildcard.
- Keep `./lib/svg-sprite/utils/index.js` as a legacy export alias in 4.0; revisit removal in a future major.
- Keep the `./utils` subpath export in 4.0 for compatibility with 2.x/3.x consumers; main-entry exports (`writeFiles`, `isResvgAvailable`, `SpriteFile`) are the preferred surface.
- Keep `yargs` as a regular dependency while the CLI ships in this package; only the `bin/` entry imports it.
- 4.0 changes must be explicit in `CHANGELOG.md` and migration notes before release.
