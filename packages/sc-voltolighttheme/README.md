# sc.voltolighttheme

Opinionated enhancements for @kitconcept/volto-light-theme

## Features

TODO: List our awesome features

## Installation

Add `sc.voltolighttheme` to the dependencies of your project, then install the profile `sc.voltolighttheme:default` in your site, from *Site Setup* → *Add-ons* or as a dependency of your own profile.

## Contribute

This package lives in `packages/sc-voltolighttheme` of the [sc-volto-light-theme](https://github.com/simplesconsultoria/sc-volto-light-theme) repository.
It is developed with the `demo` project in `backend/`, which installs it from there; see the README at the root of the repository.

- [Issue tracker](https://github.com/simplesconsultoria/sc-volto-light-theme/issues)
- [Source code](https://github.com/simplesconsultoria/sc-volto-light-theme/)

### Prerequisites ✅

-   An [operating system](https://6.docs.plone.org/install/create-project-cookieplone.html#prerequisites-for-installation) that runs all the requirements mentioned.
-   [uv](https://6.docs.plone.org/install/create-project-cookieplone.html#uv)
-   [Make](https://6.docs.plone.org/install/create-project-cookieplone.html#make)
-   [Git](https://6.docs.plone.org/install/create-project-cookieplone.html#git)
-   [Docker](https://docs.docker.com/get-started/get-docker/) (optional)

### Installation 🔧

1.  Clone this repository.

    ```shell
    git clone git@github.com:simplesconsultoria/sc-volto-light-theme.git
    cd sc-volto-light-theme
    ```

2.  Install the backend, with this package, in `.venv` at the root of the repository.

    ```shell
    make backend-install
    ```

3.  Run the tests of this package and of the demo project.

    ```shell
    make backend-test
    ```


### Add features using `plonecli` or `bobtemplates.plone`

This package provides markers as strings (`<!-- extra stuff goes here -->`) that are compatible with [`plonecli`](https://github.com/plone/plonecli) and [`bobtemplates.plone`](https://github.com/plone/bobtemplates.plone).
These markers act as hooks to add all kinds of features through subtemplates, including behaviors, control panels, upgrade steps, or other subtemplates from `bobtemplates.plone`.
`plonecli` is a command line client for `bobtemplates.plone`, adding autocompletion and other features.

To add a feature as a subtemplate to this package, use the following command pattern, in the `backend` folder.

```shell
make add <template_name>
```

For example, you can add a content type to your package with the following command.

```shell
make add content_type
```

You can add a behavior with the following command.

```shell
make add behavior
```

```{seealso}
You can check the list of available subtemplates in the [`bobtemplates.plone` `README.md` file](https://github.com/plone/bobtemplates.plone/?tab=readme-ov-file#provided-subtemplates).
See also the documentation of [Mockup and Patternslib](https://6.docs.plone.org/classic-ui/mockup.html) for how to build the UI toolkit for Classic UI.
```

## License

The project is licensed under GPLv2.

## Credits and acknowledgements 🙏

Generated using [Cookieplone (2.0.0b3)](https://github.com/plone/cookieplone) and [cookieplone-templates (66a74c3)](https://github.com/plone/cookieplone-templates/commit/66a74c3744f84b177401b25836d3702c2ef1b5f3) on 2026-07-08 13:45:31.124592. A special thanks to all contributors and supporters!
