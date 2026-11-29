# CONTEXTO.md

Describe el contexto del repositorio. Es agnóstico al agente.

## Resumen del proyecto

- Nombre: `my-portfolio` (`Web_Portfolio`)
- Propósito: Portafolio web profesional de Junior M. Lara T. (`@JMLTUnderCode`), publicado en `https://jmltundercode.github.io/Web_Portfolio/`. Se complementará con una página principal de tarjetas de presentación y contacto centralizado en `https://jmltundercode.github.io/`.
- Estado: Activo en producción (despliegue automático a GitHub Pages desde `main`).

## Stack y tooling

- Lenguaje(s): TypeScript (`~5.8.3`), CSS3, HTML5; JavaScript CommonJS en `agent-skills-installer/`.
- Runtime / versión: Node.js 20 en CI (`.github/workflows/deploy.yml`); Node.js `>= 18` requerido por `agent-skills-installer/`.
- Gestor de paquetes: `npm` (`package-lock.json`) en la raíz; `pnpm@12.23.0` (`pnpm-lock.yaml`) en `agent-skills-installer/`.
- Frameworks / librerías clave: React 19.1, React Router DOM 7.7 (`HashRouter`), Vite 7.0, `@react-three/fiber`, `@react-three/drei`, `three` (`Avatar3D`), `framer-motion`, `animate.css`, `ldrs`, `react-icons`, `lucide-react`, `react-circular-menu`.

## Estructura relevante

- Directorios principales:
  - `src/`: código fuente de la aplicación (`pages/`, `components/`, `components/animation/`, `data/`, `styles/`, `assets/`).
  - `public/assets/`: recursos estáticos servidos públicamente (`icons/`, `images/`, `logo/`, `images/avatar.glb`).
  - `.github/workflows/`: pipeline de CI/CD para GitHub Pages.
  - `agent-skills-installer/`: instalador CLI de skills desde `JMLTUnderCode/skills-hub` (parte integral del repo; no ignorar en Git).
  - `tools/`: banco de ideas y prototipos HTML/CSS/JS independientes. **No forma parte del build ni debe ser inspeccionado por agentes salvo petición explícita** (contiene alto volumen de CSS que satura el contexto).
- Entrypoints: `index.html`, `src/main.tsx`, `src/App.tsx`; CLI del instalador en `agent-skills-installer/install.js`.
- Archivos de configuración: `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `eslint.config.js`, `agent-skills-installer/package.json`, `agent-skills-installer/biome.json`.

## Comandos de verificación

- Instalación: `npm install` (en raíz) / `pnpm install` (en `agent-skills-installer/`)
- Lint: `npm run lint` (en raíz) / `pnpm run check` (en `agent-skills-installer/`)
- Typecheck: `npx tsc -b` (incluido también en `npm run build`)
- Tests: pendiente de implementar kit de testing en la app; `pnpm test` en `agent-skills-installer/` (`node --test`)
- Build: `npm run build`

## Convenciones del proyecto

- Estilo de código: TypeScript estricto (`strict: true`, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, `erasableSyntaxOnly`); ESLint v9 flat config (`react-hooks`, `react-refresh`) sobre `**/*.{ts,tsx}`; estilos en CSS plano (`src/styles/`). En `agent-skills-installer/`, Biome (4 espacios, comillas simples, punto y coma, ancho 100) y JSDoc en español.
- Convenciones de nombres: identificadores y nombres de archivos de código en inglés; respuestas, documentación, comentarios y commits en español (según `AGENTS.md`).
- Patrones a seguir: prefijar rutas dinámicas a `public/` con `BASE_URL` (`src/constants.ts`); mantener datos desacoplados y tipados en `src/data/` y `src/types.d.ts`; usar `HashRouter` en `src/App.tsx`.
- Anti-patrones a evitar: hardcodear rutas absolutas en JS/TS sin `BASE_URL` (rompe bajo `base: '/Web_Portfolio/'`); explorar `tools/` por defecto; añadir `AGENTS.md`, `CONTEXTO.md` o `agent-skills-installer/` a `.gitignore`.

## Restricciones y notas operativas

- Servicios externos / credenciales: despliegue mediante `GITHUB_TOKEN` en GitHub Actions (`.github/workflows/deploy.yml`).
- Limitaciones conocidas: `npm run lint` no se ejecuta en CI actualmente; la app principal aún no cuenta con suite de tests automatizados.
- Decisiones técnicas importantes: el portafolio se sirve bajo `/Web_Portfolio/` en GitHub Pages (`vite.config.ts`), usando `HashRouter` para compatibilidad con rutas estáticas.
