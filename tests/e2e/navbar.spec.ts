import { expect, test } from './fixtures';
import { AppPage, ROUTES } from './pages/AppPage';

test.describe('Navigation Bar', () => {
    test('redirige la raíz a About y marca el enlace activo', async ({ page }) => {
        const app = new AppPage(page);
        await page.goto('#/');
        await expect(page).toHaveURL(/#\/about$/);
        await expect(app.navLink('Sobre mí')).toHaveAttribute('aria-current', 'page');
    });

    const routes = [
        ['Sobre mí', ROUTES.about],
        ['Currículum', ROUTES.resume],
        ['Métricas de GitHub', ROUTES.metrics],
        ['Proyectos', ROUTES.projects],
    ] as const;

    for (const [name, route] of routes) {
        test(`navega a ${name} al hacer clic`, async ({ page }) => {
            const app = new AppPage(page);
            await app.goto(ROUTES.about);
            await app.navigateTo(name, route);
            await expect(app.navLink(name)).toHaveAttribute('aria-current', 'page');
        });
    }
});
