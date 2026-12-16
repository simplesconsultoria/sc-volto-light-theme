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
  '@simplesconsultoria/volto-light-theme': path.resolve(__dirname, './src'),
  '@simplesconsultoria/showcase': path.resolve(__dirname, '../showcase/src'),
  // 'promise-file-reader': require.resolve('promise-file-reader') // Add to identify dependency from package
  // Volto provides these at runtime, so they are not our dependencies and are
  // not resolvable from this package. Tests that render hooks needing a store
  // or a router still have to import them, so point at Volto's own copies.
  'redux-mock-store': path.resolve(
    __dirname,
    '../../frontend/core/packages/volto/node_modules/redux-mock-store',
  ),
  'react-intl-redux': path.resolve(
    __dirname,
    '../../frontend/core/packages/volto/node_modules/react-intl-redux',
  ),
  'react-router-dom': path.resolve(
    __dirname,
    '../../frontend/core/packages/volto/node_modules/react-router-dom',
  ),
  'react-redux': path.resolve(
    __dirname,
    '../../frontend/core/packages/volto/node_modules/react-redux',
  ),
  'semantic-ui-react': path.resolve(
    __dirname,
    '../../frontend/core/packages/volto/node_modules/semantic-ui-react',
  ),
  'react-popper': path.resolve(
    __dirname,
    '../../frontend/core/packages/volto/node_modules/react-popper',
  ),
  'github-slugger': path.resolve(
    __dirname,
    '../../frontend/core/packages/volto/node_modules/github-slugger',
  ),
  '@testing-library/jest-dom': path.resolve(
    __dirname,
    '../../frontend/core/packages/volto/node_modules/@testing-library/jest-dom',
  ),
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
