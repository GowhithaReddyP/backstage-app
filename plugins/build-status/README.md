# Build Status Plugin

This plugin provides a dashboard to monitor CI/CD build and deployment statuses across different systems.

## Features

- View build statuses from different CI/CD systems (GitHub Actions, Jenkins, CircleCI, etc.)
- Filter builds by status (success, failed, running, warning)
- Filter builds by system
- View detailed information about each build

## Installation

```bash
# From your Backstage root directory
cd plugins/build-status
yarn install
```

## Configuration

To add this plugin to your Backstage instance:

1. Add the plugin to your `packages/app/package.json`:

```json
"dependencies": {
  "@internal/plugin-build-status": "^0.1.0"
}
```

2. Import and use the plugin in your `packages/app/src/App.tsx`:

```tsx
import { BuildStatusPage } from '@internal/plugin-build-status';

// Add to your routes
<Route path="/build-status" element={<BuildStatusPage />} />
```

3. Add a link to the sidebar in `packages/app/src/components/Root/Root.tsx`:

```tsx
import BuildIcon from '@material-ui/icons/Build';

// Add to your sidebar items
<SidebarItem icon={BuildIcon} to="build-status" text="Build Status" />
```

## Development

```bash
# Start the plugin in isolation
cd plugins/build-status
yarn start
```

## API Integration

By default, this plugin uses mock data. To integrate with real CI/CD systems, you would need to:

1. Create a backend plugin to fetch data from your CI/CD systems
2. Replace the mock data usage in `BuildStatusPage.tsx` with API calls

Example API integration (replace the useEffect in BuildStatusPage.tsx):

```tsx
import { useApi, buildStatusApiRef } from '../../api';

// In your component
const buildStatusApi = useApi(buildStatusApiRef);

useEffect(() => {
  async function fetchBuilds() {
    const data = await buildStatusApi.getBuilds();
    setBuilds(data);
    setFilteredBuilds(data);
  }
  fetchBuilds();
}, []);
```