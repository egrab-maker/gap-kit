# Project Setup

## Install the package

```bash
npm install @stoovles/gap-kit
```

React 18 or 19 is required as a peer dependency.

## Required CSS import

Import the stylesheet in your application entry point to make all tokens and component styles available globally:

```tsx
import '@stoovles/gap-kit/styles.css'
```

This single import provides:
- All Gap 1.0.0 design tokens as CSS custom properties on `:root`
- All component class styles (`.gap-button`, `.gap-checkbox`, etc.)

## Using components

Import components directly from the package:

```tsx
import { Button, TextInput, Icon } from '@stoovles/gap-kit'
```

Every component is a standard React functional component. No providers, context wrappers, or theme configuration is needed — styling is handled entirely through CSS custom properties loaded by the stylesheet import.

## Build configuration

The package ships pre-compiled ES modules and CSS. No special Vite, Webpack, or bundler configuration is required beyond standard CSS import support.

## Notes

- The CSS import (`@stoovles/gap-kit/styles.css`) is needed for components to be styled — import it once at the application root
- No ThemeProvider or context wrapper is needed
- All component styles use the `gap-` class prefix to avoid collisions with your application CSS
