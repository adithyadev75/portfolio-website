# Portfolio

Adithya Dev’s personal portfolio is under development. The project uses React, Vite, JavaScript, and custom CSS. Git tracks the source, and Vercel is the planned deployment platform.

## Local development

Use Node.js 20.19 or newer in the 20.x series, or Node.js 22.12 or newer. From the `Portfolio` directory, run:

```powershell
npm.cmd ci
npm.cmd run dev
```

Open <http://localhost:5173> or the URL printed by Vite if that port is in use.

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```

The production build writes to `dist/`. The preview command serves that build locally.

## Source layout

- `src/components/` holds reusable UI components.
- `src/sections/` holds page sections.
- `src/assets/` holds images and other imported media.
- `src/data/` holds portfolio content.
- `src/styles/` holds custom styles.
- `src/hooks/` holds custom React hooks.
- `src/utils/` holds shared utility functions.
