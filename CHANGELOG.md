# Change log

<!-- You should *NOT* be adding new change log entries to this file.
     You should create a file in the news directory instead.
     For helpful instructions, please see:
     https://6.docs.plone.org/contributing/index.html#contributing-change-log-label
-->

<!-- towncrier release notes start -->
## 1.0.0b1 (2026-12-16)

### sc.voltolighttheme


#### Breaking changes:

- Removed the `sc.voltolighttheme:initial` profile and the example content from the package: they belong to the demo site of this repository, now as the `demo:initial` profile of the `backend` app. Projects that applied `sc.voltolighttheme:initial` to create example content or the `natal` theme need their own profile for that. @ericof [#50](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/50)


#### New features:

- Custom Color Groups and Block Themes can be added to and removed from a theme. A custom one is added to every theme on the site, and removing a Color Group switches the Block Themes that used it back to `primary`. The base Color Groups (`primary`, `secondary`, `accent`, `neutral`) and Block Themes (`default`, `alternative`) cannot be removed. The `initial` profile sets up a Christmas (`natal`) theme. @Humanaice 
- Default Color Groups now ship a white primary, a dark gray secondary (`#343a40`) and a dark blue accent (`#0f4c81`, `#1b4d82` in dark mode), with light text on the dark surfaces, matching the frontend defaults; new Color Groups created without colors use the same values. @Humanaice 
- Theme colors are now stored as Color Groups and Block Themes, in the JSON registry fields `color_groups` and `block_themes`, replacing the per-color fields such as `primary_color_light` and `font_family_primary`. Existing themes keep their colors, and the upgrade step to profile version 1002 converts them. Profiles that still set the old fields on `ISCVLTThemeDefinition` keep installing, including on the `default` theme, where their colors replace the shipped palette. `font_family_secondary` and the event, file and image colors are still stored and served as before. The Themes control panel serves `ISCVLTThemeSchema`, which has only the new fields, and rejects malformed Color Groups or Block Themes with a `400` instead of deleting the custom ones. Color Group ids use letters, digits and underscores. @Humanaice @ericof 


#### Bug fixes:

- Deleting a theme now removes every registry record under its prefix, so leftover records from an older theme definition no longer bring the deleted theme back. @Humanaice 
- Example content uses the Alternative block theme instead of the old name `brand`. @Humanaice 
- Saving a theme through `@controlpanels/themes/<theme-id>` no longer deletes the Color Groups and Block Themes left out of the request: `color_groups` and `block_themes` are merged by id, a group sent with only some fields keeps the others, and a group is deleted only when sent as `null`. Deleting a base group or block theme is refused with a 400 and changes nothing. @Humanaice 


#### Internal:

- Moved the package to `packages/sc-voltolighttheme`, in the repoplone 2.x layout; the `backend` app installs it from there. @ericof [#50](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/50)
- Upgraded the development and test environment to Plone 6.2.4. @ericof [#51](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/51)

### @simplesconsultoria/volto-light-theme

#### Feature

- Banner, Highlight, Logos, Slider, Carousel, Table, Accordion, Search, Listing, Teaser, Image, Introduction, Separator, TOC, Video and Event Calendar blocks now follow the block theme, width and border settings, also when used inside Vanilla Volto, `@kitconcept/volto-light-theme` and Aurora (Plate) containers. @Humanaice 
- Blocks have border controls: editors choose the border color, which sides get a border, and its width. The border is drawn where it fits each block (around the image, the text, the card or the container), and its color defaults to the block theme's accent. Projects can turn the controls off for some blocks with `config.settings.borderExcludedBlocks`; by default only the Separator block has none. @Humanaice 
- Color Groups can carry a second background layer: a responsive image (desktop/mobile, light/dark) or a CSS pattern preset (dots, grid, diagonal stripes, waves, blueprint, zigzag, radial mesh), with icon controls for size, repeat and position. The layer is inherited by cards in listings, teasers and carousels, and full-width blocks render it edge to edge. @Humanaice 
- Every block now has a Block Width option (`narrow`, `default`, `layout`, `full`) in its styles, stored as `blockWidth:noprefix`. Legacy width values are normalized, and Image and Main Image blocks aligned left or right take their width from the adjacent block instead of offering the option. @Humanaice 
- New block theme system based on Color Groups and Block Themes. A Color Group (`primary`, `secondary`, `accent`, `neutral` or custom) defines a font plus background, text, subtext and accent colors for light and dark mode; a Block Theme combines a background (`back`) Color Group with a foreground (`front`) one for cards and other elevated elements. Editors pick it per block with the new `block_theme_widget` (live preview) or build an ad-hoc `custom-<back>-<front>` theme, which propagates to the surrounding `blocks-group-wrapper`. Color Groups and Block Themes are managed in the Themes control panel, custom ones can be added and deleted, and the old `brand` theme is now `alternative` (`brand` keeps working as an alias). Blocks saved with plain VLT's `grey` theme keep their grey band with white cards: `grey` is read as `custom-secondary-primary`, unless the project defines a `grey` theme of its own. Color Group ids use letters, digits and underscores. @Humanaice @ericof 
- New default palette: a white page, a dark gray secondary (`#343a40`: footer, header bar, gray bands) and a dark blue accent (`#0f4c81`, `#1b4d82` in dark mode) replacing black and orange, with light text on the dark surfaces in both color modes. Every text and accent color meets WCAG AA contrast on its background. Links follow the primary Color Group's accent color, so they stay readable in dark mode. Sites that never set their own colors show the new palette. @Humanaice 
- The hover reader reads in the site language: English on an English site, Brazilian Portuguese on a Portuguese one, and any other language with a voice the browser has for it. Projects can set the voices to prefer for a language with `config.settings.scvlt.speechVoices`. @Humanaice 
- The theme, Color Group, Block Theme and border widgets, the block theme and border fields, the Event Metadata block and the Themes control panel swatches are now translatable: their text was hardcoded in Portuguese and now goes through react-intl with English source messages. All of it is translated to Brazilian Portuguese. @Humanaice 
- Themes control panel: picking a ready-made pattern for a Color Group's second background fills both the light and the dark mode image. The ready-made patterns are now Dots, Grid, Diagonal stripes and Blueprint. @Humanaice 

#### Bugfix

- A Color Group's second background now shows on the site wherever that group is used: on blocks with the Default and Alternative themes, on blocks still saved with the old `grey` theme, and on Highlight cards. @Humanaice 
- Borders that follow the block theme show again: the top line of the Event Metadata block and the border of the Listing headline button. They read the theme border width as a single value, so the default theme (top border only) dropped them. A Separator whose border width is set on a side other than the top keeps its line. @Humanaice 
- Card borders set in the Border widget show on every side they are set on, in one color. Without a border color picked, and always on the Alternative block theme, only the top side was drawn (Listing Grid, Teaser, Search and Carousel cards). The Alternative theme now has a border color: the Accent group's accent. @Humanaice 
- Hero block: with the narrow or default width, the block is centred again on windows narrower than 1480px instead of sticking to the left. @Humanaice 
- Highlight block: the description panel follows the block theme's front Color Group when it uses the default Grey color, so it turns dark in dark mode. Text in the panel always uses the panel's text color; in dark mode it was white on a light panel. @Humanaice 
- Import `RenderBlocks` directly from `@plone/volto/components/theme/View/RenderBlocks` in `CustomGrid/View.tsx` (and update `CustomGrid.test.tsx` to mock that module) so standalone bundlers and tests do not pull the full Volto components barrel. @Humanaice 
- Listing Grid: changing the width of the cards' top border now changes it. A width set per side, or the default theme's top border, used to leave the top border at 3px. @Humanaice 
- Picking another Block Theme in the sidebar repaints the block right away. Blocks such as Hero and Listing kept their old background while editing and only showed the new one after saving. @Humanaice 
- Separator blocks saved by `@kitconcept/volto-separator-block` with `styles.shortLine` render as a 165px line again (aligned by `align:noprefix`), instead of a full-width rule. @Humanaice 
- The Events listing template shows months, times and its "Event" and "View all" labels in the site language instead of always in Portuguese, and shows the time range of single-day events. The Event Metadata block names the visitor's time zone instead of always showing "(BRT)". @ericof 
- The Themes control panel still deletes the Color Groups and Block Themes you remove in the form, now that the backend keeps the ones a save leaves out. @Humanaice 
- The `Alternative` block theme label is now translatable, and the borders of themed blocks and tables follow the theme's accent color instead of a fixed blue. @Humanaice 
- The listing Event Calendar template no longer crashes the block on items without a `start` date: they render as plain cards, and an event with only an end date shows that date. The `EventTemplate` of `@kitconcept/volto-light-theme` is shadowed for this. @Humanaice 
- The primary Color Group font now also sets `--font-family-primary`, which `body` reads its fonts from, so the theme font reaches body text. @Humanaice 
- Theme control panel widgets are usable with assistive technology: Color Group and Block Theme cards toggle through a real button with `aria-expanded`, the delete button is no longer nested inside it, every colour picker and hex field has an accessible name, and the background size/repeat/position fields have labels. @Humanaice 
- Themes control panel: the Color Group previews label each card in that card's own text color, the accent sample picks black or white text by contrast, and the Base and second-layer tags, the active controls and the help text stay readable in dark mode. @Humanaice 

#### Internal

- Moved the package to `packages/volto-light-theme`, in the repoplone 2.x layout; the `frontend` app installs it from there. The package has its own towncrier template, and its change log links to the issues of the repository. @ericof [#50](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/50)
- Upgraded the development and test environment to Volto 19.8.3. @ericof [#52](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/52)
- Cleaned up the issues found by react-doctor (score 65 to 92 before the complexity pass): split the theme widgets into smaller components (`CardHeader`, `SwatchDropdown`, `ColorInput`, `LayerSizingControls`, `NewColorGroupForm`, `BlockThemeCard`), replaced 17 `useState` calls with one draft object, guarded numeric input parsing in `BorderWidget`, stopped redefining image components on every render in the Teaser and Slider bodies, keyed lists by id, cloned the search schema without dropping functions, and made the hover reader's timer cleanup explicit. @Humanaice 
- Moved the unit tests out of `src/` into a `tests/` folder mirroring `src/`, importing the code through the package alias, with a shared `readSource()` helper for SCSS contract tests. Lint and Prettier now check `tests/` as well. @Humanaice 
- Split the theme widgets into smaller modules (`ColorGroups/`, `BorderWidget/icons.tsx`, `_blockThemeWidget.scss`, `_borderWidget.scss`), centralized theme resolution in `config/blockThemes.ts`, replaced the `Theming.tsx` shadow with a slot registration, and added unit tests for widgets, block width, borders and themed block styles. @Humanaice 
- The local typecheck no longer reads the gitignored `dist/` build, which made it fail on an old copy of the types. @Humanaice 
- Update Storybook and design-sync helpers (`dsConfig.ts`, `dsEntry.ts`, `withTheme.tsx`, and `BlocksInventory.stories.tsx`) to populate the Volto and addon registry, export 28 design-system entries, list the 6 owned and 10 extended blocks, and preview `default`, `alternative`, and `custom-*` block themes. @Humanaice 
- Upgraded the development and test environment to Volto 19.7.0. @ericof

### Project


#### Feature

- New block theme system built on Color Groups and Block Themes, with block width and border controls on every block. Themes saved by earlier releases keep their colours, and an upgrade step (profile version 1002) migrates them; the theme widgets are translatable and translated to Brazilian Portuguese. @Humanaice [#41](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/41)


#### Internal

- Converted the repository to the repoplone 2.x layout: the packages live in `packages/`, and `backend/` (the `demo` project) and `frontend/` (the Volto app) are the apps that install them and build the container images, from the root of the repository. The sections of `CHANGELOG.md` use the package names, and the packages are published to PyPI and npm with trusted publishing. @ericof [#50](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/50)
- Upgraded the backend app to Plone 6.2.4. @ericof [#51](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/51)
- Upgraded the frontend app to Volto 19.8.3. @ericof [#52](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/52)
- Moved the Dependabot configuration to `.github/dependabot.yml`, where Dependabot reads it, and labeled its pull requests `dependencies`, `github_actions` and `skip changelog`. @ericof 
- Replaced the Cypress acceptance tests with Playwright, in `frontend/acceptance`, and run them in CI against the acceptance layer of the demo project. @ericof 
- The local Docker stack tags its images with the version in `version.txt` instead of `latest`, and builds them from the checkout when they are missing; `make stack-build` rebuilds them. @ericof 


#### Documentation

- Added `AGENTS.md`, with `CLAUDE.md` as a link to it, with guidance for coding agents on the layout, commands and conventions of the repository, and removed the `.github/instructions` files it replaces. @ericof 
- Updated the design-system documentation and its Claude Design preview pages for `@kitconcept/volto-light-theme` 8.1.4 and the Color Groups and Block Themes system, and documented the settings projects and block developers use. @Humanaice @ericof
## 1.0.0a16 (2026-11-13)

### sc.voltolighttheme

No significant changes.

### @simplesconsultoria/volto-light-theme

#### Bugfix

- Fixed invisible icons in a Follow Us block placed in the page body: the social icon colours now change only in the header bar, the mobile tools panel and the footer, and the block lines up with the content column. @ericof [#43](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/43)
- Fixed keyboard access in the Carousel and Media Carousel listing variations: links on hidden slides are no longer reachable with Tab, and the carousel area is now announced as a labelled region. @ericof [#44](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/44)
- Fixed the accessible names of the login, register and logout links in the header bar: they now match the visible, translated text instead of a fixed English label, so voice-control and screen reader users get the same name sighted users see. @ericof [#45](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/45)

#### Internal

- Added `make typecheck`, which runs TypeScript over the theme and showcase sources, and fixed the type errors it found in this package. Errors in Volto and `@kitconcept/volto-light-theme` sources are reported but do not fail the check. The `tsconfig.json` excludes for tests and stories now work. @ericof [#17](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/17)
- Replaced the exact `@kitconcept/volto-button-block` pin with `^5.1.0` and raised `@kitconcept/volto-heading-block` to `^2.6.0`, so projects get new releases of both blocks without a theme release. @ericof [#42](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/42)


### Project

#### Internal

- Added a frontend Typecheck job to CI; Storybook and the image build now wait for it. @ericof [#17](https://github.com/simplesconsultoria/sc-volto-light-theme/pull/17)


## 1.0.0a15 (2026-11-11)

### sc.voltolighttheme

#### Internal:

- Upgraded `kitconcept.voltolighttheme` to 8.1.4. @ericof [#39](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/39)


### @simplesconsultoria/volto-light-theme

#### Internal

- Upgraded `@kitconcept/volto-light-theme` to 8.1.4. @ericof [#39](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/39)


### Project

No significant changes.



## 1.0.0a14 (2026-10-30)

### sc.voltolighttheme

#### Internal:

- Upgraded `kitconcept.voltolighttheme` to 8.1.2. @ericof [#37](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/37)


### @simplesconsultoria/volto-light-theme

#### Bugfix

- Added the accessible label to the mobile pagination of the Listing block, as already done on desktop. @ericof [#37](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/37)

#### Internal

- Upgraded `@kitconcept/volto-light-theme` to 8.1.2, `@eeacms/volto-accordion-block` to 13.1.1, `@plone-collective/volto-image-editor` to 1.2.0, `@kitconcept/volto-social-blocks` to 1.1.0, and the other `@kitconcept` block add-ons to their latest releases, moving seven of them from alpha to final versions. The Event Calendar block stays available, but upstream no longer offers it as a Listing block variation. @ericof [#37](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/37)


### Project

No significant changes.



## 1.0.0a13 (2026-10-30)

### sc.voltolighttheme

#### Internal:

- Upgraded `plonegovbr.socialmedia` to 3.1.0. @ericof [#35](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/35)


### @simplesconsultoria/volto-light-theme

#### Feature

- Added documentation for the blocks of the add-on (Hero, Main Image, Quote, Byline, Custom Grid and Event Metadata), served by the `@blocks-schema` endpoint, so agents can write their data correctly. The sidebar forms of these blocks now read their schema from the block configuration. @ericof [#33](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/33)

#### Internal

- Upgraded `@plonegovbr/volto-social-media` to 3.1.0. @ericof [#35](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/35)


### Project

#### Internal

- Upgraded Volto to 19.6.1, and pinned webpack to the version in the Volto catalog so the Storybook build keeps working after lockfile updates. @ericof [#33](https://github.com/simplesconsultoria/sc-volto-light-theme/pull/33)


## 1.0.0a12 (2026-10-21)

### sc.voltolighttheme

#### Bug fixes:

- Added the missing Brazilian Portuguese translations for the theme, header and footer settings, the profiles and the theme registry, and made the Natal theme description an English message. @ericof [#31](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/31)


### @simplesconsultoria/volto-light-theme

#### Bugfix

- Translated the Custom Grid, Hero Block and Event Metadata messages into Brazilian Portuguese, and translated "Hero Block" as "Bloco Hero". @ericof [#31](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/31)


### Project

#### Internal

- CI now fails when the backend or frontend translation catalogs are out of sync with the source. @ericof [#31](https://github.com/simplesconsultoria/sc-volto-light-theme/pull/31)


## 1.0.0a11 (2026-10-02)

### sc.voltolighttheme

No significant changes.



### @simplesconsultoria/volto-light-theme

#### Bugfix

- Remove casestudy styles from our frontend. @ericof


### Project

No significant changes.



## 1.0.0a10 (2026-09-30)

### sc.voltolighttheme

No significant changes.



### @simplesconsultoria/volto-light-theme

#### Internal

- Fixed minor css mistakes from footer, listing, heroblock and others, plus fixed accordion not letting you chosemore listing variations.@humanaice


### Project

No significant changes.



## 1.0.0a9 (2026-09-30)

### sc.voltolighttheme

No significant changes.



### @simplesconsultoria/volto-light-theme

#### Internal

- Expand Storybook library with comprehensive stories for Navigation (HeaderBar, SCNavigation), DocumentByLine, AccessibilityControls, and multiple block layouts (Carousel, Grid, Teaser). @humanaice
- Implement and fix unit tests for components such as MainImageBlock, Separator, and blockThemes configurations to ensure robust rendering and correct behavior. @humanaice
- Refactor core UI components and block templates, standardizing SCSS variables and classes, resolving ESLint warnings, and enhancing overall visual consistency. @humanaice


### Project

#### Internal

- Update Design System documentation and project Inventory, including new guidelines for components, blocks layouts, and SCSS structural patterns. @humanaice


## 1.0.0a8 (2026-09-25)

### sc.voltolighttheme

#### Internal:

- Added `footer_colophon_right_text` field to the `IFooterSettings` behavior. @humanaice


### @simplesconsultoria/volto-light-theme

#### Feature

- Added a new Custom Grid block to replace standard grid layouts, featuring theme selections per column. @humanaice
- Enhanced the Colophon footer slot with two configurable text areas (left and right). Also automatically centers content if only one side is filled. @humanaice
- Updated the Events Template listing to dynamically fetch and display the location of the event. @humanaice

#### Internal

- Removed unused `uuid` dependency (replaced by `crypto.randomUUID()`), stabilized test suites fixing Semantic UI and Vitest alias issues, added new Storybooks, and synced with `.design-sync` for Cloudesign integration. @humanaice


### Project

#### Internal

- Added `EventMetadata`, `EventsTemplate`, `Colophon`, and `SimpleColorPickerWidget` components to `.design-sync/config.json`. @humanaice


## 1.0.0a7 (2026-09-23)

### sc.voltolighttheme

#### Internal:

- Upgraded `plonegovbr.socialmedia` to 3.0.0 and relaxed the `kitconcept.voltolighttheme` and `plonegovbr.socialmedia` pins to minimum versions (`>=8.0.0` and `>=3.0.0`), so downstream projects can install newer releases without conflicts. @ericof [#25](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/25)
- Atualização do vlt para 8.0.0. @humanaice.


### @simplesconsultoria/volto-light-theme

#### Internal

- Upgraded `@plonegovbr/volto-social-media` to 3.0.0. @ericof [#25](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/25)
- Atualização do vlt para 8.0.0. @humanaice.


### Project

No significant changes.



## 1.0.0a6 (2026-09-04)

### sc.voltolighttheme

#### New features:

- Added `event_color`, `file_color` and `image_color` (with `_light` and `_dark` variants) to the `ISCVLTThemeDefinition` schema and updated `default` and `initial` registry profiles, allowing site themes to control content-type colors directly from the themes control panel. @humanaice


### @simplesconsultoria/volto-light-theme

#### Feature

- Added stories for the navigation components — the navigation itself, menu items, the fat menu, and its section header and item grid — covering the active states, sections with and without children, and missing descriptions. The fixtures and a scope decorator had been written for this in an earlier change but nothing consumed them. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Added an Event view story. Upstream volto-light-theme gives the Event type its own initial blocks — `title`, a fixed `eventMetadata` and `slate` — and the `eventMetadata` block reads the schedule, location and contact fields off the content item, which is what gives the type its distinct layout. The fixture carries those fields so the block renders as it would on a site. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Extended the Storybook coverage of blocks that come from dependencies. The social embed blocks now carry the sample payloads from their own stories in `@kitconcept/volto-social-blocks` rather than invented ones; `gridBlock` gets stories at one, two, three and four columns of image blocks with titles and captions; and the page-level composition gained a grid and an embed alongside the existing blocks. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Added separator block stories covering its three controls — block width, the short-line toggle and alignment. Alignment only applies when `shortLine` is on, which its schema enforces by disabling the control otherwise, so the stories pair them rather than offering alignment on a full-width rule. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Added page-level view stories rendering a Document and a News Item through Volto's `DefaultView`, with every block the add-on ships composed in one `blocks_layout`. Block stories show each block alone; these show the spacing between them, the container widths, and the `#page-document` container that several listing rules are scoped to. The fixture seeds the querystring results the listing block would otherwise fetch, so it renders real cards without a backend. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Added stories for the four listing variations — Grid, Highlight, Carousel and Media Carousel — with a shared fixture shaped like a `@querystring-search` response. Each renders inside the `block listing <variation>` wrapper the listing block produces on a page, because `_listing.scss` is scoped to `body .block.listing`: without it none of the variation styling applies. This is what makes the restored focus outlines observable, and it closes the largest remaining gap in Storybook coverage. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Made every user-facing string in the add-on translatable. All labels, block and variation titles, schema field titles and descriptions, editor placeholders and carousel `aria-label`s now go through `react-intl` with stable message ids and English default messages, replacing the hardcoded Portuguese that had no catalogue behind it. Block and listing-variation titles are registered for extraction in `src/index.ts`, since Volto translates those through `formatMessageWithFallback` using the string itself as the id. The extraction yields 147 messages and the `pt_BR` catalogue is complete; `es` and `de` remain empty. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Added a Storybook theme decorator with three toolbar controls: colour mode (light, dark, high contrast), block theme (Primary, Brand) and site theme (an `ISCVLTThemeDefinition` record). Stories previously rendered block views bare, so `--theme-*` was undefined in every one of them and Storybook never exercised the block theme system at all — HeroBlock alone carries 30 references to it, none of which resolved. The decorator reuses `createThemeDefinition`, so a theme added to the block config needs no change there. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Added a blocks inventory and a blocks gallery to Storybook. The inventory reads `config.blocks.blocksConfig` at runtime, so it lists every block an editor actually has — 42 of them, of which this add-on ships four and extends two, the rest coming from Volto core, `@plone/volto-slate` and `@kitconcept/volto-light-theme`. The gallery renders each one through `RenderBlocks` with sample data, isolated behind a per-block error boundary so a block that throws is reported rather than blanking the page. Both update themselves when a dependency is bumped. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)

#### Bugfix

- Fixed five blocks erroring in the blocks gallery. `accordion` needs `data.data` with a nested `blocks_layout`, `slateTable` needs `data.table.rows`, and `highlight` reads `state.content.subrequests` keyed by block id — all three threw on undefined. `search` and `eventCalendar` dispatch thunks on mount, which the plain mock store rejects, so the gallery now uses Volto's real-store wrapper. All 42 registered blocks render without error. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Aligned `ThemeSettings` type and `fixtures.ts` mock data to match the actual backend schema (which provides `_light` and `_dark` pairs directly). Removed redundant CSS token generation in `themeStyles.ts` and fixed the `COLOR_FIELD` validation regex to correctly process the `_light` and `_dark` color fields. @humanaice [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Fixed the fat menu stories rendering out of position and unstyled. The panel is absolutely positioned against the menu item that triggers it, so it needs the `.desktop-menu` list and an item with width; the open state is signalled by an `active` class, which two decorators had spelled differently. Every story is now also constrained to the default container width and centred, with an opt-out for the views and header that genuinely span the page. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Fixed the navigation story decorator applying only part of the selector the stylesheet needs. `_navigation.scss` nests everything under `#navigation.navigation` and `&.scNavigation`, and the decorator supplied the id and the first class but not the second, so none of the rules matched: the fat menu rendered its content but `.submenu-items` never became a two-column grid and its links kept the browser's default colour. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Fixed keyboard focus being invisible on listing cards. Six `outline` declarations in `_listing.scss` read `--theme-top-high-contrast-foreground-color`, which no theme defined, so the whole declaration was invalid and dropped. Four of the fourteen properties mapped by `createThemeDefinition` had no value in either theme; all of them are now defined, which also restores the carousel's high-contrast foreground, gives the `brand` theme a valid `border-width` outside high-contrast mode, and makes the Pattern layer's tokens resolve. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Gave the `documentByline` block a stylesheet. It had none anywhere in `src/theme/`, so on a page it started flush against the viewport edge while every other block sat in the centred content column. The three fields are now inline, separated by a dash, at the small type step, with author names comma-separated; the byline also reads author first, then published, then modified, and its rows are paragraphs rather than nested containers. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Fixed the content-type colours doing nothing when set from the themes control panel. `_root.scss` read `--event-color-override`, `--file-color-override` and `--image-color-override`, which nothing writes: a theme's `event_color_light` setting reaches the page as `--event-color-light`. The three tokens now read the properties a theme actually sets, through `light-dark()` like every other colour, so they follow the colour mode as well. The contract between the backend schema and the stylesheet is now tested from both ends — the previous tests checked that a field derives a custom property, but not that any stylesheet reads it. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Fixed the Hero block's `fullWidth` option being unreachable. Both views branch on it to render full-bleed when there is no image, but it appeared in no fieldset, so no editor could set it. It is now part of the Layout fieldset. Also corrected a `--theme-low-contrast-foreground` reference in `_heroBlock.scss` that was missing its `-color` suffix and silently dropped the colour. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Fixed the carousel and highlight listing variations formatting dates as `pt-BR` regardless of the active language. Both now format through the locale from `react-intl`. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Fixed the header bar and accessibility control stories rendering out of context. The accessibility controls are drawn as light pills for the dark header bar, so on the story's hardcoded pale background they read as unstyled browser buttons and wrapped onto two lines; they now render inside the same `header-wrapper` → `header-bar-wrapper` → `header-bar` → `header-bar__inner` chain the header builds. The hardcoded greys in the header bar, accessibility and dropdown stories were replaced with theme tokens so they follow the colour mode, and two Portuguese labels left in the header bar mocks were translated. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Fixed the `documentByline` block presenting itself as a weather block: its schema title read "Previsão do Tempo", contradicting its registration title, and its exported data interface declared `location` and `measure` instead of the three fields the schema actually has. The block is now titled "Byline" throughout, and its boolean fields are no longer marked required — one of them defaults to `false`, which made the block unsaveable in a strict form. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)

#### Internal

- Replaced the story imagery with fourteen bundled photographs of known provenance. The fixtures pointed at `picsum.photos` — arbitrary third-party images, no licence trail, and a network request at view time. They now `import` files from `src/storybook/images/`, which webpack inlines for Storybook and esbuild inlines for the Claude Design export, so stories render offline and reproducibly. A new `imageScales()` helper shapes them the way Plone's REST API shapes an image field, and `optimize.sh` keeps them under a weight budget that matters because the export inlines them as data URIs. Also scoped the package's `README.md` ignore rule to the package root: a bare rule was hiding `src/storybook/README.md`, which `DESIGN_SYSTEM.md` links to, from git entirely. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Added a test guarding the contract between `createThemeDefinition` and `_root.scss`. Nothing else catches a theme property that the factory maps but the stylesheet never defines: a `var()` with no definition and no fallback is invalid at computed-value time, so the whole declaration is silently dropped — which is how six focus outlines in `_listing.scss` stopped rendering. The test reads the `:root` block specifically, because a token declared only under `[data-theme='high-contrast']` is still undefined in light and dark. Verified by reintroducing both original defects and confirming each one fails it. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Storybook now serves the add-on's `public` folder at its root, so a story can reference a bundled asset as `/images/example.jpg` instead of depending on a remote image host at view time. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Stopped publishing what projects do not consume. `.npmignore` now excludes stories, tests, their fixture assets, and the build products the design-system export emits — npm ignores `.gitignore` entirely once an `.npmignore` exists, so gitignored artifacts were being packed. The tarball drops from 404 files (1242 KB) to 192 (509 KB). @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Prepared the add-on for export to Claude Design. `createThemeDefinition` moved to its own `config/blockThemes` module — `config/blocks` re-exports it, so every existing import is unchanged — because importing the factory from there registers every block and drags in the slate editor. Four modules under `src/storybook/` supply what a standalone bundle lacks: a curated component surface, Volto's razzle-time globals, a minimally seeded config registry, and the provider chain the storybook decorators would otherwise give a story. The icons in `ThemeToggle` and `HoverReaderControls` are now imported through the package name rather than a relative path, the same form `.storybook/preview.jsx` already used, so a bundler other than webpack can resolve them. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)
- Split the stories by ownership: a story for a component this package ships stays beside the component, and a story for a component from a dependency moved to `src/storybook/` next to the decorator and the shared fixtures. The blocks inventory and gallery, Volto's `DefaultView`, core's `gridBlock` and the separator block were filed under `components/` as though the add-on owned them. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/22)


### Project

#### Documentation

- Brought the design system documentation up to date with the Storybook work: the story count and classification, the container and theme decorator conventions, the blocks gallery result, and where story images belong. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/pull/22)
- Rewrote the design system manifest from verified evidence and moved it under `docs/design-system/`, leaving a short pointer at the repository root. The previous draft carried 69 unverified claims and 51 open items, and re-documented the schemas of blocks belonging to dependencies; the manifest now covers what the add-on owns, states the rules that govern how it composes with the layers beneath it, and points at the runtime inventory rather than repeating a list that goes stale. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/pull/22)
- Added preview pages for the four blocks the add-on ships, generated from the built Storybook rather than hand-written: each is the real component output with its computed styles inlined, captured in both colour modes and, for the blocks that read `--theme-*`, in both block themes. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/pull/22)
- Reduced the gaps document to what is still open. It had grown to hold a record of every defect fixed along the way, which obscured the point of the document; the durable findings about registered custom properties and stylesheet scoping moved into the manifest, where they belong as rules rather than as history, and the sections were renumbered with the inbound references updated to match. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/pull/22)
- Reconciled the design-system documentation with the palette and theme-schema changes: the contrast section now records both WCAG failures as fixed and what fixed them, the per-project overlay section describes the 38 `_light`/`_dark` colour fields the control panel actually serves, and the content-type colours, base ramp and type scale carry their current values. `GAPS.md` was renumbered when its resolved sections were removed, so every cross-reference in `DESIGN_SYSTEM.md`, `INVENTORY.md` and the preview pages was re-pointed; the identical `narrow` and `default` container widths were restored as an open gap, having been removed while still true. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/pull/22)
- Added a machine-extracted design system reference under `docs/design-system/`: an inventory of every block, listing variation, theme mapping and custom property with its resolved light and dark value; a gap analysis carrying a full WCAG contrast audit of the shipped palette; and self-contained preview pages for the colour system, the block themes and the type scale, marked up for import into Claude Design. @ericof [#22](https://github.com/simplesconsultoria/sc-volto-light-theme/pull/22)


## 1.0.0a5 (2026-08-24)

### sc.voltolighttheme

#### New features:

- Added named themes: managers define them in a new Themes control panel and editors select one per site or section through the `sc.voltolighttheme.themeselector` behavior. Themes are stored in the registry as `ISCVLTThemeDefinition` records, exposed through the `sc.voltolighttheme.themes` vocabulary, and their settings are resolved when the field is serialized, so the closest theme up the acquisition chain applies. Also replaced the `kitconcept.voltolighttheme` header and footer behaviors with our own. @ericof [#20](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/20)
- Added an `intranet` extension profile that enables the `sc.voltolighttheme.intranetheader` behavior on the site root in place of `sc.voltolighttheme.siteheader`. The profile is hidden from the add-ons control panel, so it is applied by a distribution rather than installed by hand. @ericof

#### Internal:

- Bumped the default profile to version 1001 and added the matching upgrade step, which reimports the registry, the Plone Site FTI and the control panel configuration, and uninstalls `kitconcept.voltolighttheme`. The dependency on `profile-kitconcept.voltolighttheme:default` was dropped, and its header, theme and footer behaviors are now unregistered through `z3c.unconfigure` when the package is present. @ericof [#20](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/20)
- Moved the `natal` example theme out of the default profile and into the `initial` example-content profile, so a plain installation ships only the `default` theme. @ericof

#### Tests

- Consolidated the test fixtures into a single `tests/conftest.py`: `dummy_type_schema` and `create_dummy_content` were duplicated verbatim in `tests/behaviors/conftest.py`, which also held the only definition of the `role_request` they depend on. `portal_factory` gained a `container` flag so a type can hold pages, and `themed_portal` builds on it instead of declaring its own FTI. @ericof


### @simplesconsultoria/volto-light-theme

#### Feature

- Added a Themes control panel for managing named themes, where a theme can be edited, duplicated from an existing one, or deleted — the default theme can be edited like any other, only its deletion is refused. The selected theme is applied by overriding the colour custom properties for the whole page; it is read from the `@inherit` expander, so a section inherits the closest theme set above it, and unsaved edits are previewed live while the form is open. @ericof [#20](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/20)

#### Bugfix

- Fixed the header and footer briefly losing their inherited settings when leaving an edit form. Volto resets `content.data` before re-fetching, which blanked every value read from the inherit expander; those values now live in their own store slice that survives the reset. @ericof
- Fixed the themes control panel showing a blank page to a user without the permission to manage themes. The panel now renders `Unauthorized` when the API refuses the fetch, which is the only check that tells an editor apart from a manager — a token is present for both. @ericof

#### Internal

- Split the themes control panel into `ThemesUI`, `ThemesList`, `ThemeForm`, `ThemesToolbarActions` and `ThemeSwatches`, with a Storybook story for each, so the panel's four states can be seen without a running site. @ericof


### Project

#### Internal

- Deploy Storybook from the main workflow, and take the Node version from the workflow inputs rather than a job output that is not in scope there. @ericof


## 1.0.0a4 (2026-08-05)

### sc.voltolighttheme

No significant changes.



### @simplesconsultoria/volto-light-theme

#### Breaking

- Removed the `@kitconcept/volto-dsgvo-banner` add-on, so the theme no longer ships the DSGVO cookie banner or its Matomo and Google Analytics tracker dependencies. Projects that need it should add the add-on to their own configuration. @ericof [#18](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/18)


### Project

No significant changes.



## 1.0.0a3 (2026-08-03)

### sc.voltolighttheme

No significant changes.



### @simplesconsultoria/volto-light-theme

#### Bugfix

- Fixed subitem and it's styling + Hero block button styling. @humanaice


### Project

No significant changes.



## 1.0.0a2 (2026-07-31)

### sc.voltolighttheme

No significant changes.



### @simplesconsultoria/volto-light-theme

#### Bugfix

- Fix `tsconfig.json` to avoid shipping dev-only `paths` to the published npm tarball, which broke alias resolution in consuming projects. @humanaice [#14](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/14)


### Project

No significant changes.



## 1.0.0a1 (2026-07-30)

### sc.voltolighttheme

#### New features:

- Added example content showcasing the new blocks and elements, and included Link in the navigation displayed types. @ericof [#4](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/4)
- Added a backend container image that ships with a Plone site and the example content already created, so the demo stack starts with a populated site. @ericof [#7](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/7)
- Added a footer behavior with a brand slogan and a brand message, and enabled the kitconcept footer behavior so a site can set its own footer logo. Both are editable per site and subsite, and the example content now fills them in. @ericof


### @simplesconsultoria/volto-light-theme

#### Feature

- Added an offset setting to listing blocks, letting a listing skip the first N items of its query and paginate over the remainder. @ericof [#2](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/2)
- Added a component registry lookup for structural components, so a project can choose which header, navigation, mobile navigation and footer to render through the vlt settings instead of customizing the components. Unknown names fall back to the upstream light theme component. @ericof [#8](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/8)
- Moved the accessibility bar out of the header component and into the headerTop slot, so a project can replace or remove it without customizing the header. @ericof [#9](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/9)
- Added Storybook coverage for `DocumentByLine` with publication, modification, and author states. @humanaice
- Added Storybook coverage for the accessibility controls, including `ThemeToggle`, `FontSizeControls` and `HoverReaderControls`. @humanaice
- Added `TeaserTemplate` and refactored existing Carousel and MediaCarousel listing block templates.
- Added a showcase add-on that lists the components registered for each slot and lets a visitor switch between them from a floating panel. It lives in its own package and only loads when RAZZLE_VLT_SHOWCASE is set on the server, so it stays out of client sites. @ericof
- Added and updated multiple blocks including DocumentByLine, HeroBlock, Listing (with Grid and Carousel templates), MainImageBlock, and QuoteBlock. @humanaice
- Added custom hooks (`useAutoCollapse`, `useNavCollapse`, `useTheme`) and preferences utilities for UI behaviors.
- Added new PostFooter component with its corresponding styles. @humanaice
- Added new content type colors configuration, alongside various SCSS style improvements for blocks and components. @humanaice
- Changed the post footer to show the brand slogan, brand message and footer logo configured on the site, replacing the placeholder text it shipped with. @ericof
- Enhanced Navigation and Header components with updates to MenuItem, SubMenu, MobileTools, and FontSizeControls. @matheus
- Implemented Accessibility Controls in Header, featuring ThemeToggle, FontSizeControls, HoverReaderControls, and text-to-speech support. @humanaice
- Improved HeroBlock component including updates to schema, data handling, view, and added image information tests. @matheus
- Introduced `DropdownMenu` component and its SCSS styles for general dropdown use cases in the theme.
- Overhauled Navigation system with support for SubMenu, MenuItem sections, and mobile accessibility dropdowns. @humanaice
- Refactored `HeaderBar` UI, including Accessibility Controls and Theme Toggle components, applying `react-doctor` optimizations.
- Reorganized the header accessibility features into a dedicated header bar. The accessibility controls, language selector, theme toggle and user tools now render in a configurable `HeaderBar` (with a mobile dropdown), each toggled through `settings.scvlt.headerBar`, replacing the previous `headerTop` accessibility bar slot. @ericof
- Updated Listing blocks with improvements in GridTemplate, CarouselTemplate, MediaCarouselTemplate, and added querystring results integration. @matheus
- Updated SCNavigation, Header, and related components to improve layout and responsiveness.
- Upgraded Volto to 19.1.6 and `@kitconcept/volto-light-theme` to 8.0.0-alpha.31, adopting the upstream component registry (`getVLTComponent`) and removing the local customizations and helpers now provided upstream. Added the calendar, DSGVO banner and image-editor blocks. @ericof

#### Bugfix

- Fixed the fat menu staying open after navigating through a simple link in the navigation. @ericof [#3](https://github.com/simplesconsultoria/sc-volto-light-theme/issue/3)

#### Internal

- Adjust spacing and typographic inheritance in the DropdownMenu. @humanaice
- Cleaned up obsolete Listing overrides (`GridTemplate.jsx`, `getAsyncData.js`, `withQuerystringResults.jsx`).
- Refactor HeroBlock to better use the default container space. @humanaice
- Refactor accessibility controls (HeaderBar, MobileTools) and Hover components for better usability. @humanaice
- Refactored base SCSS structure (added mixins, moved views) and updated project TypeScript definitions and configurations.
- Updated global theme variables, root configurations, typography, and SCSS structure for blocks and components. @humanaice


### Project

#### Feature

- Changed the Docker Compose stack to run the published demo images from ghcr.io instead of building them locally, removing the ZEO service and its data volume, and made the stack hostname configurable through the STACK_HOSTNAME environment variable. @ericof [#7](https://github.com/simplesconsultoria/sc-volto-light-theme/pull/7)
- Enabled the showcase add-on on the demo stack by setting RAZZLE_VLT_SHOWCASE on the frontend service. @ericof
