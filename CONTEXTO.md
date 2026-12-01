# CONTEXTO.md

Describe el contexto del repositorio. Es agnóstico al agente.

## Resumen del proyecto

- Nombre: `my-portfolio` (`Web_Portfolio`)
- Propósito: Portafolio web profesional de Junior M. Lara T. (`@JMLTUnderCode`), publicado en `https://jmltundercode.github.io/Web_Portfolio/`. Se complementará con una página principal de tarjetas de presentación y contacto centralizado en `https://jmltundercode.github.io/`.
- Estado: Activo en producción (despliegue automático a GitHub Pages desde `main`).

## Stack y tooling

- Lenguaje(s): TypeScript (`~5.8.3`), CSS3, HTML5; JavaScript CommonJS en `agent-skills-installer/`.
- Runtime / versión: Node.js 20 en CI (`.github/workflows/deploy.yml`); Node.js `>= 18` requerido por `agent-skills-installer/`.
- Gestor de paquetes: `pnpm@12.23.0` (`pnpm-lock.yaml`) en la raíz y en `agent-skills-installer/`.
- Frameworks / librerías clave: React 19.1, React Router DOM 7.7 (`HashRouter`), Vite 7.0, `@react-three/fiber`, `@react-three/drei`, `three` (`Avatar3D`), `framer-motion`, `animate.css`, `ldrs`, `react-icons`, `lucide-react`, `react-circular-menu`, Vitest, Testing Library y Playwright.
- Finales de línea: LF en archivos de texto mediante `.gitattributes` y `.editorconfig`; los binarios no se convierten.

## Estructura relevante

- Directorios principales:
  - `src/`: código fuente de la aplicación (`pages/`, `components/`, `components/animation/`, `data/`, `styles/`, `assets/`).
  - `public/assets/`: recursos estáticos servidos públicamente (`icons/`, `images/`, `logo/`, `images/avatar.glb`).
  - `.github/workflows/`: pipelines de despliegue y validación en PR.
  - `src/test/`: configuración y mocks compartidos de Vitest.
  - `tests/e2e/`: suite E2E de Playwright con Page Objects en `tests/e2e/pages/`.
  - `scripts/validate.mjs`: pipeline centralizado de validación por fases.
  - `.gitattributes` y `.editorconfig`: política de finales de línea LF y formato base del editor.
  - `agent-skills-installer/`: instalador CLI de skills desde `JMLTUnderCode/skills-hub` (parte integral del repo; no ignorar en Git).
  - `tools/`: banco de ideas y prototipos HTML/CSS/JS independientes. **No forma parte del build ni debe ser inspeccionado por agentes salvo petición explícita** (contiene alto volumen de CSS que satura el contexto).
- Entrypoints: `index.html`, `src/main.tsx`, `src/App.tsx`; CLI del instalador en `agent-skills-installer/install.js`.
- Archivos de configuración: `package.json`, `pnpm-workspace.yaml`, `vite.config.ts`, `vitest.config.ts`, `playwright.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `tsconfig.e2e.json`, `biome.json`, `agent-skills-installer/package.json`, `agent-skills-installer/biome.json`.

## Comandos de verificación

- Instalación: `pnpm install` (en raíz) / `pnpm install` (en `agent-skills-installer/`)
- Desarrollo y preview: `pnpm dev` / `pnpm preview`
- Lint / Check: `pnpm run lint`, `pnpm run check` / `pnpm run check:fix` (en raíz y en `agent-skills-installer/`)
- Typecheck: `pnpm run typecheck` (app + E2E), `pnpm run typecheck:e2e` (solo E2E); `tsc -b` también se ejecuta en `pnpm run build`
- Tests unitarios: `pnpm run test`, `pnpm run test:watch` y `pnpm run test:coverage` (Vitest)
- Tests E2E: `pnpm run test:e2e` (Playwright levanta un preview en `http://localhost:4173/Web_Portfolio/` con 1 worker)
- Build: `pnpm run build`
- Pipeline completo: `pnpm run validate` ejecuta `pnpm install --frozen-lockfile`, `pnpm run check:fix` (o `check` en CI), `pnpm run typecheck`, `pnpm run test:coverage`, `pnpm run build` y `pnpm run test:e2e`
- Salida de `pnpm run validate`: muestra el comando de cada fase y filtra la salida exitosa de tests; solo imprime warnings, errores o el detalle de un fallo
- Tests del instalador: `pnpm test` en `agent-skills-installer/` (`node --test`)

## Convenciones del proyecto

- Estilo de código: TypeScript estricto (`strict: true`, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, `erasableSyntaxOnly`); Biome (`biome.json`) como linter y formateador en raíz y en `agent-skills-installer/`; estilos en CSS plano (`src/styles/`). JSDoc en español en `agent-skills-installer/`.
- Convenciones de nombres: identificadores y nombres de archivos de código en inglés; respuestas, documentación, comentarios y commits en español (según `AGENTS.md`).
- Finales de línea: LF en texto; no introducir CRLF. En Windows, `core.autocrlf` no debe alterar la política impuesta por `.gitattributes`.
- Patrones a seguir: prefijar rutas dinámicas a `public/` con `BASE_URL` (`src/constants.ts`); mantener datos desacoplados y tipados en `src/data/` y `src/types.d.ts`; usar `HashRouter` en `src/App.tsx`; centralizar la navegación E2E en Page Objects con rutas Hash (`#/...`) y `baseURL` de Playwright.
- Anti-patrones a evitar: hardcodear puertos o rutas absolutas en tests (rompe cuando cambia el servidor o el `base`); usar `waitForTimeout()` en E2E; explorar `tools/` por defecto; añadir `AGENTS.md`, `CONTEXTO.md` o `agent-skills-installer/` a `.gitignore`.

## Restricciones y notas operativas

- Servicios externos / credenciales: despliegue mediante `GITHUB_TOKEN` en GitHub Actions (`.github/workflows/deploy.yml`).
- Limitaciones conocidas: `npm run lint` no se ejecuta en CI; la validación de PR usa `pnpm run validate` y `pnpm run check` sin escritura. `coverage/`, `playwright-report/` y `test-results/` están ignorados por Git.
- Decisiones técnicas importantes: el portafolio se sirve bajo `/Web_Portfolio/` en GitHub Pages (`vite.config.ts`), usando `HashRouter` para compatibilidad con rutas estáticas.
