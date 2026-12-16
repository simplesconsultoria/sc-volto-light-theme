# Simples Consultoria VLT: Volto app

The `frontend` app of this repository: the Volto app used to develop and try [`@simplesconsultoria/volto-light-theme`](../packages/volto-light-theme/).
It is not published.

- `make install` checks out Volto in `core/` (with `mrs-developer`, from `mrs.developer.json`) and installs the pnpm workspace.
  The workspace installs the add-ons of this repository from `../packages/volto-light-theme` and `../packages/showcase`.
- `make start` starts Volto on port 3000, against the backend of `../backend`.
- `make lint`, `make format`, `make test`, `make typecheck` and `make i18n` run on the packages in `../packages/`.
- `make storybook-start` and `make storybook-build` run Storybook on the stories of the packages.
- The acceptance tests use Playwright, in `acceptance/tests`: see the README at the root of the repository.

The container image builds from the root of the repository, so it can copy the packages next to the app:

```shell
docker build . -f frontend/Dockerfile
```
