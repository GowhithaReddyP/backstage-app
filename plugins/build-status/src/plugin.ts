import {
  createPlugin,
  createRoutableExtension,
} from '@backstage/core-plugin-api';

import { rootRouteRef } from './routes';

export const buildStatusPlugin = createPlugin({
  id: 'build-status',
  routes: {
    root: rootRouteRef,
  },
});

export const BuildStatusPage = buildStatusPlugin.provide(
  createRoutableExtension({
    name: 'BuildStatusPage',
    component: () =>
      import('./components/BuildStatusPage').then(m => m.BuildStatusPage),
    mountPoint: rootRouteRef,
  }),
);