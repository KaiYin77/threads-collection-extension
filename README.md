# Threads Post Collector

A Chrome extension to collect all posts from a Threads author on the current page.

## Tech Stack

- **CRXJS** - Vite plugin for building Chrome extensions
- **React** - UI framework
- **TypeScript** - Type safety
- **shadcn/ui** - UI components built on Radix UI
- **Tailwind CSS** - Styling

## Development

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Load the extension in Chrome:
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `dist` folder from this project

## Build

Build the extension for production:

```bash
npm run build
```

The built extension will be in the `dist` folder.

## Usage

1. Navigate to a Threads profile page (threads.net)
2. Click the extension icon
3. Click "Collect Posts" button
4. All posts on the current page will be collected and displayed in the textarea

## Features

- Modern React-based UI with shadcn components
- TypeScript for type safety
- Hot Module Replacement (HMR) during development
- Optimized production builds with Vite
