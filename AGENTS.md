# AGENTS.md

Guidance for coding agents working in this repository. `CLAUDE.md` is a symbolic link to this file.

## What this repository is

Simples Consultoria VLT: opinionated enhancements for `@kitconcept/volto-light-theme`, published as two add-ons that are released together:

| Package | Folder | Registry |
| --- | --- | --- |
| `sc.voltolighttheme` (Plone add-on) | `packages/sc-voltolighttheme` | PyPI |
| `@simplesconsultoria/volto-light-theme` (Volto add-on) | `packages/volto-light-theme` | npm |

The repository follows the **repoplone 2.x** layout, described in `repository.toml`:

- `packages/` holds the packages. `packages/showcase` (`@simplesconsultoria/showcase`) is not published and is not listed in `repository.toml`.
- `backend/` is the `demo` Plone project, the app that installs `sc.voltolighttheme` from `packages/` through `mx.ini`. It owns the demo site: the `demo:initial` profile and the example content in `backend/src/demo/setuphandlers/examplecontent`. It is not published.
- `frontend/` is the Volto app. `make install` checks out Volto in `frontend/core` (from `frontend/mrs.developer.json`), and the pnpm workspace installs the packages from `../packages/`. It is not published.
- `docs/design-system/` documents the design system. `.design-sync/` holds the Claude Design export: read `.design-sync/NOTES.md` before touching it.

Put code in the package it belongs to. The add-ons must work in any Plone/Volto project, so anything only the demo site needs (example content, demo users, demo themes) belongs in `backend/src/demo` or `frontend/`, never in `packages/`.

## Commands

Always use the `make` targets; never call `pip`, `uv pip`, `uv add`, `pnpm install` or `pnpm start` directly. From the root of the repository:

| Task | Command |
| --- | --- |
| Install everything | `make install` |
| Backend only | `make backend-install`, `make backend-start` (port 8080), `make backend-create-site` |
| Frontend only | `make frontend-install`, `make frontend-start` (port 3000) |
| Format / lint | `make format`, `make lint` |
| Tests | `make test` (backend: add-on and demo; frontend: unit tests) |
| i18n | `make i18n` |
| Storybook | `make storybook-start`, `make storybook-build` |
| Container images | `make build-images` |

Inside `frontend/`: `make typecheck` (TypeScript over the packages; upstream errors are printed, not counted) and `make ci-test`.

The Python virtual environment is `.venv`, at the root of the repository. The backend Makefile reads the settings from `repository.toml` through `uvx --prerelease=allow repoplone settings dump`.

### Acceptance tests

Playwright, in `frontend/acceptance/tests`, against the `demo.testing.ACCEPTANCE_TESTING` layer. In three shells:

```shell
make acceptance-backend-start
make acceptance-frontend-dev-start
make acceptance-test
```

Install the browser once with `make -C frontend install-acceptance`. Do not add Cypress tests.

### Container images

The local stack (`docker-compose.yml`, `make stack-*`) tags its images with the version in `version.txt` and builds them from this checkout when they are missing; `make stack-build` rebuilds them. Run it through the Makefile, which sets `STACK_VERSION`.

Every Dockerfile builds from the **root** of the repository, so it can copy the packages next to its app: `docker build . -f backend/Dockerfile` or `docker build . -f frontend/Dockerfile`. The frontend Dockerfile rewrites the `../packages/` paths of the workspace and the lock file; keep that in step with `frontend/pnpm-workspace.yaml`.

## Change log

Every change that touches a package, an app or the repository needs a news fragment; CI runs `repoplone changelog check`.

| Area | News folder |
| --- | --- |
| `sc.voltolighttheme` | `packages/sc-voltolighttheme/news/` |
| `@simplesconsultoria/volto-light-theme` | `packages/volto-light-theme/news/` |
| Repository (CI, apps, docs) | `news/` |

- Name a fragment `<issue>.<type>`, or `+<slug>.<type>` without an issue. Types: `breaking`, `feature`, `bugfix`, `internal`, `documentation` (and `tests` for the Python package).
- Write in English, past tense, one paragraph, ending with the author's GitHub handle (`@handle`).
- The root `CHANGELOG.md` has one section per package, named after the package, and a `Project` section; the names come from `towncrier.section` in `repository.toml`. Never edit change logs by hand: `repoplone release` builds them.
- Releases are cut by a maintainer with `repoplone release`. The `Release` workflow publishes both packages with trusted publishing. Do not bump versions or tag.

## Python (backend and `sc.voltolighttheme`)

- Python 3.12 or later; Ruff for formatting and linting, `zpretty` for XML and ZCML. Run `make format` before committing.
- Use `plone.api` rather than direct Zope or CMF access.
- Tests use pytest with `pytest-plone` fixtures. Read a sibling test and its `conftest.py` before writing a new one, and follow their shape. The add-on's tests live in `packages/sc-voltolighttheme/tests`, the demo's in `backend/tests`.
- A change to a GenericSetup profile needs an upgrade step and a bump of the profile version in `metadata.xml`.
- ZCML changes need a restart of the backend.

## TypeScript, React and Volto (frontend packages)

- Use TypeScript for new code, functional components with hooks, and follow the rules of hooks. Keep components small and focused; prefer immutable data, optional chaining and nullish coalescing.
- The Volto version is the tag in `frontend/mrs.developer.json`; check the [Volto documentation](https://6.docs.plone.org/volto/index.html) for that version before using an API.
- Use Volto's own components and utilities, and `@plone/components` for common UI elements. Take types from `@plone/types`.
- After changing the Volto tag, keep `"webpack": "catalog:"` in `pnpm.overrides`, check that `frontend/pnpm-lock.yaml` resolves a single webpack version, and run `make storybook-build`.
- Unit tests use Vitest; the packages' `vitest.config.mjs` take Volto's configuration from `frontend/core`.
- Stories (`*.stories.tsx`) live next to their components, under each package's `src/`.

## Internationalization

- Code identifiers are in English.
- Every UI string is translatable: `defineMessages` and `useIntl` in the frontend, the `sc.voltolighttheme` (or `demo`) i18n domain in the backend. No hardcoded text.
- Run `make i18n` after adding or changing a message and commit the updated catalogs; CI fails when they are out of sync.

## Documentation

- The README at the root gives the overview of both add-ons and the instructions for contributors. The READMEs of the packages (`packages/sc-voltolighttheme/README.md` for PyPI, `packages/volto-light-theme/README.md` for npm) give installation instructions for end users and link back to the repository. `backend/README.md` and `frontend/README.md` describe the apps.
- Describe features concretely ("Adds width and border controls to every block"), not by name alone ("Blocks").
- When documenting how to add the Volto add-on to a project, point to the `package.json` of the project's policy add-on, in its `packages/` folder, and to its `addons` array; never the top-level `package.json`.
- Never edit the paragraph about Cookieplone (it starts with **Generated using**).
- When the layout, a command or a workflow changes, update the READMEs and `docs/` in the same change.

## Working rules

- Check the official documentation (Plone, Volto, repoplone) before writing code or commands. When none exists, say so and label the approach as experimental.
- Use official APIs and framework conventions; no temporary workarounds.
- Claim something works only after running it: a passing test, a command that exits 0, a build that completes. A green suite proves a behavior change only if a test fails without it.
- If the same approach fails twice, stop and reassess instead of repeating it.
- Comment the why of non-obvious code, not the what.
