# Changelog

<!--
   You should *NOT* be adding new change log entries to this file.
   You should create a file in the news directory instead.
   For helpful instructions, please see:
   https://github.com/plone/plone.releaser/blob/master/ADD-A-NEWS-ITEM.rst
-->

<!-- towncrier release notes start -->

## 1.0.0b1 (2026-12-16)


### Breaking changes:

- Removed the `sc.voltolighttheme:initial` profile and the example content from the package: they belong to the demo site of this repository, now as the `demo:initial` profile of the `backend` app. Projects that applied `sc.voltolighttheme:initial` to create example content or the `natal` theme need their own profile for that. @ericof [#50](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/50)


### New features:

- Custom Color Groups and Block Themes can be added to and removed from a theme. A custom one is added to every theme on the site, and removing a Color Group switches the Block Themes that used it back to `primary`. The base Color Groups (`primary`, `secondary`, `accent`, `neutral`) and Block Themes (`default`, `alternative`) cannot be removed. The `initial` profile sets up a Christmas (`natal`) theme. @Humanaice 
- Default Color Groups now ship a white primary, a dark gray secondary (`#343a40`) and a dark blue accent (`#0f4c81`, `#1b4d82` in dark mode), with light text on the dark surfaces, matching the frontend defaults; new Color Groups created without colors use the same values. @Humanaice 
- Theme colors are now stored as Color Groups and Block Themes, in the JSON registry fields `color_groups` and `block_themes`, replacing the per-color fields such as `primary_color_light` and `font_family_primary`. Existing themes keep their colors, and the upgrade step to profile version 1002 converts them. Profiles that still set the old fields on `ISCVLTThemeDefinition` keep installing, including on the `default` theme, where their colors replace the shipped palette. `font_family_secondary` and the event, file and image colors are still stored and served as before. The Themes control panel serves `ISCVLTThemeSchema`, which has only the new fields, and rejects malformed Color Groups or Block Themes with a `400` instead of deleting the custom ones. Color Group ids use letters, digits and underscores. @Humanaice @ericof 


### Bug fixes:

- Deleting a theme now removes every registry record under its prefix, so leftover records from an older theme definition no longer bring the deleted theme back. @Humanaice 
- Example content uses the Alternative block theme instead of the old name `brand`. @Humanaice 
- Saving a theme through `@controlpanels/themes/<theme-id>` no longer deletes the Color Groups and Block Themes left out of the request: `color_groups` and `block_themes` are merged by id, a group sent with only some fields keeps the others, and a group is deleted only when sent as `null`. Deleting a base group or block theme is refused with a 400 and changes nothing. @Humanaice 


### Internal:

- Moved the package to `packages/sc-voltolighttheme`, in the repoplone 2.x layout; the `backend` app installs it from there. @ericof [#50](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/50)
- Upgraded the development and test environment to Plone 6.2.4. @ericof [#51](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/51)

## 1.0.0a16 (2026-11-13)

No significant changes.


## 1.0.0a15 (2026-11-11)


### Internal:

- Upgraded `kitconcept.voltolighttheme` to 8.1.4. @ericof [#39](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/39)

## 1.0.0a14 (2026-10-30)


### Internal:

- Upgraded `kitconcept.voltolighttheme` to 8.1.2. @ericof [#37](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/37)

## 1.0.0a13 (2026-10-30)


### Internal:

- Upgraded `plonegovbr.socialmedia` to 3.1.0. @ericof [#35](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/35)

## 1.0.0a12 (2026-10-21)


### Bug fixes:

- Added the missing Brazilian Portuguese translations for the theme, header and footer settings, the profiles and the theme registry, and made the Natal theme description an English message. @ericof [#31](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/31)

## 1.0.0a11 (2026-10-02)

No significant changes.


## 1.0.0a10 (2026-09-30)

No significant changes.


## 1.0.0a9 (2026-09-30)

No significant changes.


## 1.0.0a8 (2026-09-25)


### Internal:

- Added `footer_colophon_right_text` field to the `IFooterSettings` behavior. @humanaice 

## 1.0.0a7 (2026-09-23)


### Internal:

- Upgraded `plonegovbr.socialmedia` to 3.0.0 and relaxed the `kitconcept.voltolighttheme` and `plonegovbr.socialmedia` pins to minimum versions (`>=8.0.0` and `>=3.0.0`), so downstream projects can install newer releases without conflicts. @ericof [#25](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/25)
- Atualização do vlt para 8.0.0. @humanaice. 

## 1.0.0a6 (2026-09-04)


### New features:

- Added `event_color`, `file_color` and `image_color` (with `_light` and `_dark` variants) to the `ISCVLTThemeDefinition` schema and updated `default` and `initial` registry profiles, allowing site themes to control content-type colors directly from the themes control panel. @humanaice 

## 1.0.0a5 (2026-08-24)


### New features:

- Added named themes: managers define them in a new Themes control panel and editors select one per site or section through the `sc.voltolighttheme.themeselector` behavior. Themes are stored in the registry as `ISCVLTThemeDefinition` records, exposed through the `sc.voltolighttheme.themes` vocabulary, and their settings are resolved when the field is serialized, so the closest theme up the acquisition chain applies. Also replaced the `kitconcept.voltolighttheme` header and footer behaviors with our own. @ericof [#20](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/20)
- Added an `intranet` extension profile that enables the `sc.voltolighttheme.intranetheader` behavior on the site root in place of `sc.voltolighttheme.siteheader`. The profile is hidden from the add-ons control panel, so it is applied by a distribution rather than installed by hand. @ericof 


### Internal:

- Bumped the default profile to version 1001 and added the matching upgrade step, which reimports the registry, the Plone Site FTI and the control panel configuration, and uninstalls `kitconcept.voltolighttheme`. The dependency on `profile-kitconcept.voltolighttheme:default` was dropped, and its header, theme and footer behaviors are now unregistered through `z3c.unconfigure` when the package is present. @ericof [#20](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/20)
- Moved the `natal` example theme out of the default profile and into the `initial` example-content profile, so a plain installation ships only the `default` theme. @ericof 


### Tests

- Consolidated the test fixtures into a single `tests/conftest.py`: `dummy_type_schema` and `create_dummy_content` were duplicated verbatim in `tests/behaviors/conftest.py`, which also held the only definition of the `role_request` they depend on. `portal_factory` gained a `container` flag so a type can hold pages, and `themed_portal` builds on it instead of declaring its own FTI. @ericof 

## 1.0.0a4 (2026-08-05)

No significant changes.


## 1.0.0a3 (2026-08-03)

No significant changes.


## 1.0.0a2 (2026-07-31)

No significant changes.


## 1.0.0a1 (2026-07-30)


### New features:

- Added example content showcasing the new blocks and elements, and included Link in the navigation displayed types. @ericof [#4](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/4)
- Added a backend container image that ships with a Plone site and the example content already created, so the demo stack starts with a populated site. @ericof [#7](https://github.com/simplesconsultoria/sc-volto-light-theme/issues/7)
- Added a footer behavior with a brand slogan and a brand message, and enabled the kitconcept footer behavior so a site can set its own footer logo. Both are editable per site and subsite, and the example content now fills them in. @ericof
