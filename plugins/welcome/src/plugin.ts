import {
  createPlugin,
  createRoutableExtension,
} from '@backstage/core-plugin-api';

import { rootRouteRef } from './routes';

export const welcomePlugin = createPlugin({
  id: 'welcome',
  routes: {
    root: rootRouteRef,
  },
});

export const WelcomePage = welcomePlugin.provide(
  createRoutableExtension({
    name: 'WelcomePage',
    component: () =>
      import('./components/WelcomePage').then(m => m.WelcomePage),
    mountPoint: rootRouteRef,
  }),
);