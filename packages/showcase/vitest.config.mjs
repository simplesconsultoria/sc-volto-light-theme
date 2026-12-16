import { defineConfig } from 'vitest/config';
// Volto is not a dependency of this package: its configuration comes from
// the Volto checkout of the frontend app.
import voltoVitestConfig from '../../frontend/core/packages/volto/vitest.config.mjs';
import path from 'path';

// Volto's config runs the tests through test.projects, and each project brings
// its own resolve.alias. A top-level resolve.alias here would never be applied,
// so these have to be merged into every project instead.
const addonAliases = {
  '@plone/volto': path.resolve(__dirname, '../../frontend/core/packages/volto/src'), // Add paths accordingly
  '@kitconcept/volto-light-theme': path.resolve(
    __dirname,
    './node_modules/@kitconcept/volto-light-theme/src',
  ),
  '@simplesconsultoria/volto-light-theme': path.resolve(
    __dirname,
    '../volto-light-theme/src',
  ),
  '@simplesconsultoria/showcase': path.resolve(__dirname, './src'),
  // 'promise-file-reader': require.resolve('promise-file-reader') // Add to identify dependency from package
};

// This package lives in `packages/`, outside the Volto app in `frontend/`, so
// Vite finds no workspace above it and serves only this package's files. Allow
// the whole repository: the Volto app, with Volto in `frontend/core`, and its
// `node_modules`.
const server = {
  fs: {
    allow: [path.resolve(__dirname, '../..')],
  },
};

export default defineConfig({
  ...voltoVitestConfig,
  server,
  resolve: {
    ...voltoVitestConfig.resolve,
    alias: {
      ...voltoVitestConfig.resolve?.alias,
      ...addonAliases,
    },
  },
  test: {
    ...voltoVitestConfig.test,
    projects: voltoVitestConfig.test.projects.map((project) => ({
      ...project,
      server,
      resolve: {
        ...project.resolve,
        alias: {
          ...project.resolve?.alias,
          ...addonAliases,
        },
      },
    })),
  },
});
