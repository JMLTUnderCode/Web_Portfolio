import { expect, test } from './fixtures';
import { ProjectsPage } from './pages/ProjectsPage';

test.describe('Projects Page', () => {
    test.beforeEach(async ({ page }) => {
        const projects = new ProjectsPage(page);
        await projects.goto();
    });

    test('carga el listado de proyectos', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await expect(projects.cards).toHaveCount(4);
        await expect(projects.card('Portfolio Web')).toBeVisible();
    });

    test('carga las imágenes locales', async ({ page }) => {
        const projects = new ProjectsPage(page);
        const images = projects.cards.locator('img');

        await expect(images).toHaveCount(4);
        for (const image of await images.all()) {
            await expect
                .poll(async () =>
                    image.evaluate((element) => {
                        const img = element as HTMLImageElement;
                        return img.complete && img.naturalWidth > 0;
                    })
                )
                .toBe(true);
        }
    });

    test('el hover muestra el icono', async ({ page }) => {
        const projects = new ProjectsPage(page);
        const card = projects.card('Portfolio Web');

        await card.locator('.project-link').hover();
        await expect.poll(() => projects.getFirstIconOpacity()).toBeGreaterThan(0.95);
    });

    test('abre y cierra el modal restaurando el scroll', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await projects.openProject('Portfolio Web');
        await projects.closeModal();
    });

    test('filtra por Web Development', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await projects.filterBy('Web development');
        await expect(projects.categoryCards('web development')).toHaveCount(2);
        await expect(projects.cards).toHaveCount(2);
    });

    test('filtra por Game Development', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await projects.filterBy('Game development');
        await expect(projects.categoryCards('game development')).toHaveCount(1);
        await expect(projects.card('Dexel Survival Dungeon')).toBeVisible();
    });

    test('muestra títulos y categorías', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await expect(projects.cards.locator('.project-title')).toHaveCount(4);
        await expect(projects.cards.locator('.project-category')).toHaveCount(4);
    });

    test('mantiene el listado en móvil @mobile', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await expect(projects.cards).toHaveCount(4);
    });
});
