# Ryby z Mazur — Premium Fish Products

A multilingual (PL/EN) website for Ryby z Mazur, showcasing traditional dried fish, smoked fish, jar marinades, and fresh fish from the Masurian Lakes region.

## Tech Stack

- **React 18** with Vite
- **Tailwind CSS** for styling
- **react-i18next** for internationalization (Polish & English)
- **Framer Motion** for animations
- **shadcn/ui** components

## Local Development Setup

### Prerequisites

- **Node.js 18+** (recommended: use [nvm](https://github.com/nvm-sh/nvm) to manage versions)
- **npm** (comes with Node.js)

### Quick Start

```bash
# 1. Clone the repository
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at **http://localhost:8080**

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on port 8080 |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

### Testing Production Build

```bash
npm run build
npm run preview
```

This builds the app and serves it locally to verify everything works before deployment.

## Project Structure

```
src/
├── assets/          # Images (hero slides, product photos, logos)
│   ├── deli/        # Fish deli product images
│   ├── dried/       # Dried fish product images
│   ├── jars/        # Jar marinades product images (.webp)
│   └── smoked/      # Smoked fish product images
├── components/      # React components
│   └── ui/          # shadcn/ui components
├── hooks/           # Custom React hooks
├── lib/             # Utilities (i18n config, utils)
├── pages/           # Page components
└── index.css        # Global styles & Tailwind config

public/
├── locales/         # Translation files (en.json, pl.json)
└── favicon.png      # Site favicon
```

## Internationalization

The site supports Polish (`/pl`) and English (`/en`) routes. Translation files are located in:
- `public/locales/pl.json` — Polish translations
- `public/locales/en.json` — English translations

## Environment Variables

**No `.env` file is required** for the frontend. The app runs without any environment configuration.

## Troubleshooting

### Styles not loading / UI looks broken
- Ensure you ran `npm install` before `npm run dev`
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check that `tailwind.config.ts` includes `.jsx` in the content array (already configured)

### Port 8080 already in use
- The dev server uses port 8080 by default
- Either close the application using that port, or modify `vite.config.ts` to use a different port

### Images not loading
- All images are included in `src/assets/` — no external dependencies
- If images are missing after clone, ensure Git LFS is not filtering them

## Deployment

### Self-hosted
```bash
npm run build
# Deploy the `dist/` folder to any static hosting (Vercel, Netlify, etc.)
```

### Vercel / Netlify
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Deploy!



## License

Private project — all rights reserved.
