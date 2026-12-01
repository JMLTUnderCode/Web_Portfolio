# Web Portfolio

Este es mi portafolio profesional, desarrollado en **React** y modernizado a partir de una versión inicial en HTML/CSS puro. Aquí muestro mis proyectos, experiencia y formas de contacto, integrando animaciones, filtrado dinámico y una experiencia visual atractiva.

## Características principales

- **Desarrollado con React** para una experiencia interactiva y moderna.
- **Animación 3D de avatar** usando modelos GLB y React Three Fiber.
- **Filtrado de proyectos** en el portafolio de manera dinámica y responsiva.
- **Estilos personalizados** y efectos visuales (como fondo neón animado).
- **Integración de iconos** con [react-icons](https://react-icons.github.io/react-icons/).
- **Responsive design** para dispositivos móviles y escritorio.
- **Enlaces sociales** que abren en nueva pestaña.
- **Código modular y documentado** para fácil mantenimiento y escalabilidad.

## Instalación y uso

1. Clona el repositorio:
   ```sh
   git clone https://github.com/JMLTUnderCode/Web_Portfolio.git
   cd Web_Portfolio
   ```

2. Instala las dependencias:
   ```sh
   pnpm install
   ```

3. Inicia el servidor de desarrollo:
   ```sh
   pnpm dev
   ```

4. Abre [http://localhost:5173/Web_Portfolio/](http://localhost:5173/Web_Portfolio/) en tu navegador.

## Scripts

Requiere Node.js 20 o superior, `pnpm@12.23.0` y Chromium de Playwright para E2E (`pnpm exec playwright install --with-deps chromium`).

| Comando                    | Propósito                                                                 |
| -------------------------- | ------------------------------------------------------------------------- |
| `pnpm install`             | Instala las dependencias respetando `pnpm-lock.yaml`.                     |
| `pnpm dev`                 | Inicia el servidor de desarrollo de Vite.                                  |
| `pnpm build`               | Verifica TypeScript y genera el build de producción.                       |
| `pnpm preview`             | Sirve localmente el build de producción.                                   |
| `pnpm run lint`            | Ejecuta el lint de Biome sobre `src` y `vite.config.ts`.                    |
| `pnpm run check`           | Valida formato y lint sin modificar archivos.                              |
| `pnpm run check:fix`       | Aplica las correcciones automáticas de Biome.                              |
| `pnpm run typecheck`       | Verifica TypeScript de la aplicación y de los tests E2E.                   |
| `pnpm run typecheck:e2e`   | Verifica únicamente los tests E2E.                                        |
| `pnpm run test`            | Ejecuta los tests unitarios y de integración con Vitest.                   |
| `pnpm run test:watch`      | Ejecuta Vitest en modo interactivo.                                        |
| `pnpm run test:coverage`   | Ejecuta los tests y genera el reporte de cobertura.                        |
| `pnpm run test:e2e`        | Ejecuta Playwright con el preview automático.                              |
| `pnpm run validate`        | Ejecuta el pipeline completo de validación por fases.                      |

## Validación

`pnpm run validate` ejecuta las fases en orden y se detiene en el primer fallo. La salida de los tests se resume: no imprime los casos aprobados y solo muestra warnings, errores o el detalle completo de un fallo. Cada fase muestra en consola el comando que la ejecuta mediante `Cmd:`.

| Fase | Comando                                      | Propósito                                      |
| ---- | -------------------------------------------- | ---------------------------------------------- |
| 1    | `pnpm install --frozen-lockfile`             | Instalar dependencias con el lockfile congelado. |
| 2    | `pnpm run check:fix` o `pnpm run check` en CI | Validar formato y lint con Biome.              |
| 3    | `pnpm run typecheck`                         | Verificar TypeScript de la app y de E2E.        |
| 4    | `pnpm run test:coverage`                     | Ejecutar tests unitarios con cobertura.         |
| 5    | `pnpm run build`                             | Generar el build de producción.                 |
| 6    | `pnpm run test:e2e`                          | Ejecutar la suite E2E con Playwright.           |

Los tests E2E usan un worker para reducir carga local y levantan un preview en `http://localhost:4173/Web_Portfolio/`. Los reportes se generan en `playwright-report/` y los fallos en `test-results/`; ambos directorios, junto con `coverage/`, están ignorados por Git.

## Finales de línea

El repositorio normaliza los archivos de texto a LF con `.gitattributes` y `.editorconfig`. Los archivos binarios se mantienen intactos. En Windows, Git respeta `eol=lf`; si un working tree existente conserva CRLF, normalízalo en un árbol limpio o vuelve a clonar el repositorio.

## Estructura del proyecto

- `/src/pages` — Páginas principales (About, Resume, Portfolio, etc.)
- `/src/components` — Componentes reutilizables (Header, Avatar3D, Navbar, etc.)
- `/src/data` — Datos tipados de proyectos, habilidades, experiencia y métricas
- `/src/styles` — Archivos CSS personalizados
- `/src/test` — Configuración y mocks compartidos de Vitest
- `/tests/e2e` — Suite E2E de Playwright y Page Objects
- `/scripts/validate.mjs` — Pipeline centralizado de validación
- `/.github/workflows` — Pipelines de despliegue y validación en PR
- `/.gitattributes` y `/.editorconfig` — Política de finales de línea y formato del editor
- `/public/assets` — Imágenes, modelos 3D, iconos y recursos estáticos

## Créditos

- Basado en el diseño original de [@codewithsadee](https://github.com/codewithsadee).
- Mejorado y adaptado por Junior Miguel Lara Torres [@JMLTUnderCode](https://github.com/JMLTUnderCode).