# AGENTS.md

## Run Commands
- `npm run dev` - Start dev server at http://localhost:3000
- `npm run build` - Production build
- `npm run start` - Start production server
- `npm run lint` - ESLint check (`eslint`)

## Conventions
- Path alias: `@/*` maps to `./src/*`
- Tailwind v4 (CSS `@theme` directives, no `tailwind.config.ts`)
- shadcn/ui-style components in `src/components/ui/`
- Zustand for client state (`src/store/*.ts`)
- TanStack React Query via `src/lib/queryClient.ts`

## Architecture
- Entry: `src/app/page.tsx`
- API layer: `src/lib/api/*.api.ts` (expects backend at separate origin)
- Real-time: Socket.io client in `src/lib/socket.ts`
- Axios instance: `src/lib/axios.ts`
- Auth helpers: `src/lib/auth.ts`
- Stripe integration: `src/lib/stripe.ts`

## Design System
- Font: Geist Sans (loaded via CDN)
- Fonts set via CSS variables: `--font-sans`, `--font-heading`, `--font-mono`
- Custom animations: fade-in, slide-up, slide-in-right, scale-in, float, shimmer
- Utility classes: `.glass`, `.gradient-mesh`, `.animate-delay-[100-500]`
- Colors: Deep navy primary (`--primary: oklch(0.21 0.04 250)`) with oklch-based scheme
- Dark mode via `.dark` class on `<html>`

## Notes
- No test framework configured
- Frontend-only client; requires backend API running separately
- Socket.io connects to backend at runtime (configure CORS if needed)