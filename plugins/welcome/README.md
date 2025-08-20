# Welcome Plugin

This is a frontend plugin for Backstage that provides a custom welcome page for users.

## Features

- Provides an overview of key Backstage features
- Links to important sections of the application
- Demonstrates how to create and deploy a React plugin inside Backstage

## Installation

```bash
# From your Backstage root directory
cd plugins/welcome
yarn install
```

## Configuration

To add this plugin to your Backstage instance:

1. Add the plugin to your `packages/app/package.json`:

```json
"dependencies": {
  "@internal/plugin-welcome": "^0.1.0"
}
```

2. Import and use the plugin in your `packages/app/src/App.tsx`:

```tsx
import { WelcomePage } from '@internal/plugin-welcome';

// Add to your routes
<Route path="/welcome" element={<WelcomePage />} />
```

3. Add a link to the sidebar in `packages/app/src/components/Root/Root.tsx`:

```tsx
import HomeIcon from '@material-ui/icons/Home';

// Add to your sidebar items
<SidebarItem icon={HomeIcon} to="welcome" text="Welcome" />
```

## Development

```bash
# Start the plugin in isolation
cd plugins/welcome
yarn start
```