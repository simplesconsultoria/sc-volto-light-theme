# Simples Consultoria VLT: demo project

The `backend` app of this repository: `demo`, a Plone project to develop and try [`sc.voltolighttheme`](../packages/sc-voltolighttheme/).
It is not published.

`demo` installs the add-on from `../packages/sc-voltolighttheme`, through `mx.ini`, and has two profiles:

- `demo:default` installs `sc.voltolighttheme:default`.
- `demo:initial` imports the example content of the demo site, from `src/demo/setuphandlers/examplecontent`, and adds the `natal` (Christmas) theme.

`make create-site` creates the Plone site `Plone`, for the Volto frontend in `../frontend`, with both profiles.
Set `EXAMPLE_CONTENT=0` to create the site without the example content.
`make update-example-content` exports the content of that site back into `src/demo/setuphandlers/examplecontent`.

## Development

From the root of the repository:

```shell
make backend-install
make backend-start
```

The virtual environment is in `.venv`, at the root of the repository.

`make test` runs the tests of the add-on, in `../packages/sc-voltolighttheme/tests`, and those of the demo project, in `tests`.

`make acceptance-backend-start` starts the backend of the acceptance tests on port 55001, with the layer `demo.testing.ACCEPTANCE_TESTING`.

The container images build from the root of the repository, so they can copy the add-on next to the demo project:

```shell
docker build . -f backend/Dockerfile
```
