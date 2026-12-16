# Simples Consultoria VLT 🚀

[![Built with Cookieplone](https://img.shields.io/badge/built%20with-Cookieplone-0083be.svg?logo=cookiecutter)](https://github.com/plone/cookieplone-templates/)
[![Black code style](https://img.shields.io/badge/code%20style-black-000000.svg)](https://github.com/psf/black)
[![CI](https://github.com/simplesconsultoria/sc-volto-light-theme/actions/workflows/main.yml/badge.svg)](https://github.com/simplesconsultoria/sc-volto-light-theme/actions/workflows/main.yml)

Opinionated enhancements for @kitconcept/volto-light-theme

## Quick Start 🏁

### Prerequisites ✅

-   An [operating system](https://6.docs.plone.org/install/create-project-cookieplone.html#prerequisites-for-installation) that runs all the requirements mentioned.
-   [uv](https://6.docs.plone.org/install/create-project-cookieplone.html#uv)
-   [nvm](https://6.docs.plone.org/install/create-project-cookieplone.html#nvm)
-   [Node.js and pnpm](https://6.docs.plone.org/install/create-project.html#node-js) 24
-   [Make](https://6.docs.plone.org/install/create-project-cookieplone.html#make)
-   [Git](https://6.docs.plone.org/install/create-project-cookieplone.html#git)
-   [Docker](https://docs.docker.com/get-started/get-docker/) (optional)


### Installation 🔧

1.  Clone this repository, then change your working directory.

    ```shell
    git clone git@github.com:simplesconsultoria/sc-volto-light-theme.git
    cd sc-volto-light-theme
    ```

2.  Install this code base.

    ```shell
    make install
    ```


### Fire Up the Servers 🔥

1.  Create a new Plone site on your first run.

    ```shell
    make backend-create-site
    ```

2.  Start the backend at http://localhost:8080/.

    ```shell
    make backend-start
    ```

3.  In a new shell session, start the frontend at http://localhost:3000/.

    ```shell
    make frontend-start
    ```

Voila! Your Plone site should be live and kicking! 🎉

### Local Stack Deployment 📦

Deploy a local Docker Compose environment that includes the following.

- Docker images for Backend and Frontend 🖼️
- A stack with a Traefik router 🗃️
- Accessible at [http://sc-volto-light-theme.localhost](http://sc-volto-light-theme.localhost) 🌐

Run the following commands in a shell session.

```shell
make stack-create-site
make stack-start
```

And... you're all set! Your Plone site is up and running locally! 🚀

The images are tagged with the version in `version.txt`, and built from this checkout when they are missing.
After changing the code, rebuild them with `make stack-build`.

## Upgrading 🔄

### From 1.0.0a16 or earlier to 1.0.0a17 (new theme system)

1.0.0a17 replaces the 32 per-color fields of each theme with **Color Groups** and **Block Themes**, and gives every block **width** and **border** controls. Your content, your theme and your code keep working: bump the versions, run the upgrade step, and check the few changes listed under [What changes](#what-changes).

1.  **Bump the versions.**

    | Where | Package | Version |
    | --- | --- | --- |
    | Backend (`pyproject.toml`) | `sc-voltolighttheme` | `1.0.0a17` or later |
    | Backend (`pyproject.toml`) | `kitconcept.voltolighttheme` | `8.1.4` or later |
    | Frontend (`package.json`) | `@simplesconsultoria/volto-light-theme` | `1.0.0-alpha.17` or later |
    | Frontend (`mrs.developer.json`, `core`) | `@plone/volto` | tag `19.7.0` or later |

    After changing the Volto tag, keep `"webpack": "catalog:"` in `pnpm.overrides`, check that `pnpm-lock.yaml` resolves a single webpack version, and run `make storybook-build`.

2.  **Install.**

    ```shell
    make install
    ```

3.  **Run the upgrade step** (profile `1002`). It turns each theme's old colors into Color Groups.

    -   In the site: *Site Setup* → *Add-ons* → *Upgrade* next to *Simples Consultoria VLT: Install*.
    -   Or from your own policy package, in a new upgrade step:

        ```python
        def upgrade_sc_volto_light_theme(context):
            context.upgradeProfile("sc.voltolighttheme:default")
        ```

    Until it runs, the site already shows the right colors: they are derived from the old fields on every read.

4.  **Check** the *Themes* control panel: each theme shows its Color Groups, with the colors it had before.

#### What keeps working without changes

| You have | What happens |
| --- | --- |
| Themes stored with the old color fields (`primary_color_light`, `font_family_primary`, …) | Converted to Color Groups by the upgrade step; derived on read until then. |
| A `registry.xml` in your profile setting those fields on `ISCVLTThemeDefinition` | Still imports, on existing and new sites, including on the `default` theme: its colors replace the palette this add-on ships. They are stored as Color Groups the next time the theme is saved. |
| `font_family_secondary` and the event, file and image colors | Still stored and applied. They are not shown in the control panel form. |
| Blocks saved with the `brand` theme | Shown as `alternative`. |
| Blocks saved with plain VLT's `grey` theme | Shown as before, a grey band with white cards (`custom-secondary-primary`). A project that defines its own `grey` theme keeps it. |
| Block width stored in `data.blockWidth` or `styles.blockWidth` | Still read. New edits store it in `styles['blockWidth:noprefix']`. |
| CSS using `--primary-color`, `--secondary-color`, `--primary-foreground-color`, … | Still defined, now fed by the Color Groups. |
| Blocks from your own add-ons | Get the theme, width and border controls automatically, even when registered after this add-on. |

#### What changes

| Change | What to do |
| --- | --- |
| **New default palette.** Sites that never set their own colors change from black and orange to white surfaces, a dark gray secondary (`#343a40`) and a dark blue accent (`#0f4c81`), both with light text, and the default font follows the primary Color Group. Links use the primary Color Group's accent color. | Set your palette in your theme profile (see below) or in the *Themes* control panel. |
| **Theme REST data.** `@controlpanels/themes/<theme-id>` serves `color_groups` and `block_themes` instead of the per-color keys (`primary_color_light`, …), as soon as the new code is deployed. | Read `color_groups.<group>.<role>_color_<mode>`. The old keys are still accepted when writing. A `PATCH` merges `color_groups` and `block_themes` by id: entries left out are kept, and an entry sent as `null` is deleted on every theme. |
| **Color Group ids** use lowercase letters, digits and underscores (`my_brand`). | Nothing, unless a client creates groups through the API. |
| **No default social networks.** The footer shows the site's `social_links`, or nothing. | Set `config.settings.socialNetworks` in your project if it relied on a frontend list. |

#### Optional follow-ups

-   **Your own blocks:** theme colors and borders reach a block through the `className` and `style` props its view receives. Pass both to the block's root element:

    ```jsx
    <div className={`block my-block ${className}`} style={style}>
    ```

    To keep a block out of the border controls, add its id to `config.settings.borderExcludedBlocks` (default: `['separator']`).

-   **Your theme profile:** write the theme as Color Groups. Keep the interface `ISCVLTThemeDefinition`, which also accepts `font_family_secondary` and the event, file and image colors. The easiest way is to adjust the theme in the control panel of an upgraded site and copy the JSON served at `@controlpanels/themes/<theme-id>`:

    ```xml
    <records interface="sc.voltolighttheme.interfaces.ISCVLTThemeDefinition"
             prefix="sc.voltolighttheme.theme.default">
      <value key="name">My theme</value>
      <value key="color_groups">{"primary": {"id": "primary", "name": "Primary", "background_color_light": "#ffffff", …}, …}</value>
      <value key="block_themes">{"default": {"id": "default", "name": "Primary", "back_color_group": "primary", "front_color_group": "neutral"}, …}</value>
      <value key="font_family_secondary">Inter, sans-serif</value>
      <value key="event_color_light">#d32f2f</value>
    </records>
    ```

    The old fields map to Color Group keys like this, for the groups `primary`, `secondary`, `accent` and `neutral` and the modes `light` and `dark`:

    | Old field | Key in `color_groups.<group>` |
    | --- | --- |
    | `<group>_color_<mode>` | `background_color_<mode>` |
    | `<group>_foreground_color_<mode>` | `text_color_<mode>` |
    | `<group>_low_foreground_color_<mode>` | `subtext_color_<mode>` |
    | `<group>_accent_color_<mode>` | `accent_color_<mode>` |
    | `font_family_primary` | `font_family` of each group |

    Leave out `block_themes` to get the defaults, `default` and `alternative`. `backend/src/demo/profiles/initial/registry/sc.voltolighttheme.themes.xml` in this repository is a complete example.

## Project structure 🏗️

The repository follows the repoplone 2.x layout: the packages it publishes live in `packages/`, and the apps that develop them and build the container images live in `backend/` and `frontend/`. `repository.toml` describes both.

| Folder | What it is | Published |
| --- | --- | --- |
| `packages/sc-voltolighttheme` | The Plone add-on `sc.voltolighttheme`: behaviors, control panel, profiles, example content and its tests. | PyPI |
| `packages/volto-light-theme` | The Volto add-on `@simplesconsultoria/volto-light-theme`: blocks, components, theme and its unit tests. | npm |
| `packages/showcase` | `@simplesconsultoria/showcase`, the settings showcase used by the demo site. | No |
| `backend` | The `demo` Plone project: installs `sc.voltolighttheme` from `packages/` (through `mx.ini`), creates the demo site and runs the acceptance backend. | No (container image) |
| `frontend` | The Volto app: checks out Volto in `frontend/core`, installs the packages from `packages/` in its pnpm workspace, and runs Storybook and the Playwright acceptance tests in `frontend/acceptance`. | No (container image) |
| `docs` | Design system documentation. | No |

The Python virtual environment is `.venv`, at the root of the repository.
The container images build from the root of the repository, so each Dockerfile can copy the packages next to its app:

```shell
make build-images
# or, for one image
docker build . -f backend/Dockerfile
docker build . -f frontend/Dockerfile
```

### Change log

Each package has its own change log and news folder:

| Package | News folder | Change log |
| --- | --- | --- |
| `sc.voltolighttheme` | `packages/sc-voltolighttheme/news` | `packages/sc-voltolighttheme/CHANGELOG.md` |
| `@simplesconsultoria/volto-light-theme` | `packages/volto-light-theme/news` | `packages/volto-light-theme/CHANGELOG.md` |
| The repository (CI, apps, documentation) | `news` | — |

`CHANGELOG.md`, at the root, gathers them, with one section per package (named after the package) and a `Project` section for the repository.
The section names come from `towncrier.section` in `repository.toml`.

### Releases

`repoplone release` bumps the versions, builds the change logs, tags and creates the GitHub release.
The `Release` workflow then publishes `sc.voltolighttheme` to PyPI and `@simplesconsultoria/volto-light-theme` to npm with trusted publishing: no token is stored in the repository.

## Code quality assurance 🧐

To check your code against quality standards, run the following shell command.

```shell
make check
```

### Format the codebase

To format and rewrite the code base, ensuring it adheres to quality standards, run the following shell command.

```shell
make format
```

| Section | Tool | Description | Configuration |
| --- | --- | --- | --- |
| backend | Ruff | Python code formatting, imports sorting  | [`backend/pyproject.toml`](./backend/pyproject.toml), [`packages/sc-voltolighttheme/pyproject.toml`](./packages/sc-voltolighttheme/pyproject.toml) |
| backend | `zpretty` | XML and ZCML formatting  | -- |
| frontend | ESLint | Fixes most common frontend issues | [`frontend/.eslintrc.js`](./frontend/.eslintrc.js) |
| frontend | prettier | Format JS and Typescript code  | [`.prettierrc`](./.prettierrc) |
| frontend | Stylelint | Format Styles (css, less, sass)  | [`frontend/.stylelintrc`](./frontend/.stylelintrc) |

Formatters can also be run within the `backend` or `frontend` folders: each one covers its app and the packages it installs.

### Linting the codebase
or `lint`:

 ```shell
make lint
```

| Section | Tool | Description | Configuration |
| --- | --- | --- | --- |
| backend | Ruff | Checks code formatting, imports sorting  | [`backend/pyproject.toml`](./backend/pyproject.toml), [`packages/sc-voltolighttheme/pyproject.toml`](./packages/sc-voltolighttheme/pyproject.toml) |
| backend | Pyroma | Checks Python package metadata  | -- |
| backend | check-python-versions | Checks Python version information  | -- |
| backend | `zpretty` | Checks XML and ZCML formatting  | -- |
| frontend | ESLint | Checks JS / Typescript lint | [`frontend/.eslintrc.js`](./frontend/.eslintrc.js) |
| frontend | prettier | Check JS / Typescript formatting  | [`.prettierrc`](./.prettierrc) |
| frontend | Stylelint | Check Styles (css, less, sass) formatting  | [`frontend/.stylelintrc`](./frontend/.stylelintrc) |

Linters can be run individually within the `backend` or `frontend` folders.

## Tests 🧪

```shell
make test
```

runs the tests of the backend (`sc.voltolighttheme`, in `packages/sc-voltolighttheme/tests`, and the demo project, in `backend/tests`) and the unit tests of the frontend packages.

### Acceptance tests

The acceptance tests use [Playwright](https://playwright.dev/), in `frontend/acceptance/tests`.
Run each of these in its own shell session:

```shell
make acceptance-backend-start      # the demo project's acceptance layer, on port 55001
make acceptance-frontend-dev-start # Volto on port 3000, against that backend
make acceptance-test               # Playwright in interactive mode
```

Install the browser Playwright uses once, with `make -C frontend install-acceptance`.

## Internationalization 🌐

Generate translation files for Plone and Volto with ease:

```shell
make i18n
```

### Hover reader languages

The hover reader in the header bar reads text aloud in the site language: a
site in English is read in English, one in Brazilian Portuguese in Portuguese.
For each language, the browser uses its best installed voice. Brazilian
Portuguese and English come with voice preferences; a project tunes another
language by appending it to `config.settings.scvlt.speechVoices` in its own
add-on:

```js
config.settings.scvlt.speechVoices = [
  ...config.settings.scvlt.speechVoices,
  {
    lang: 'es-ES', // BCP-47 tag given to the browser's speech synthesis
    preferredNames: ['Google', 'Microsoft'], // optional: voices to try first
  },
];
```

An entry matches the site language exactly or by language (`es-ES` serves a
site in `es`). A language without an entry is still read, in that language,
with whatever voice the browser picks.

## Credits and acknowledgements 🙏

Generated using [Cookieplone (2.0.0b3)](https://github.com/plone/cookieplone) and [cookieplone-templates (66a74c3)](https://github.com/plone/cookieplone-templates/commit/66a74c3744f84b177401b25836d3702c2ef1b5f3) on 2026-07-08 13:45:31.124592. A special thanks to all contributors and supporters!
