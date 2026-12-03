import { expect, test } from './fixtures';
import {
    FIRST_CARD_ICON_SELECTOR,
    FIRST_CARD_IMAGE_SELECTOR,
    METRIC_TITLES,
    MetricsPage,
} from './pages/MetricsPage';

test.describe('GitHub Metrics', () => {
    test.beforeEach(async ({ page }) => {
        const metrics = new MetricsPage(page);
        await metrics.goto();
    });

    test('carga las seis métricas', async ({ page }) => {
        const metrics = new MetricsPage(page);
        await expect(metrics.cards).toHaveCount(6);
        for (const title of METRIC_TITLES) {
            await expect(metrics.card(title)).toHaveCount(1);
        }
    });

    test('muestra las imágenes en desktop', async ({ page }) => {
        const metrics = new MetricsPage(page);
        await metrics.expectImagesLoaded();
        for (const image of await metrics.images.all()) {
            await expect(image).toBeVisible();
        }
    });

    test('el hover revela y escala el icono', async ({ page }) => {
        const metrics = new MetricsPage(page);
        const initialOpacity = await metrics.getOpacity(FIRST_CARD_ICON_SELECTOR);

        expect(initialOpacity).toBeLessThan(0.2);
        await metrics.hoverFirstCard();
        await expect.poll(() => metrics.getOpacity(FIRST_CARD_ICON_SELECTOR)).toBeGreaterThan(0.95);
        await expect.poll(() => metrics.getScale(FIRST_CARD_ICON_SELECTOR)).toBeGreaterThan(0.95);
    });

    test('el hover escala la imagen', async ({ page }) => {
        const metrics = new MetricsPage(page);

        await metrics.hoverFirstCard();
        await expect.poll(() => metrics.getScale(FIRST_CARD_IMAGE_SELECTOR)).toBeGreaterThan(1.05);
    });

    test('abre y cierra el modal', async ({ page }) => {
        await page.route(/^https:\/\//, (route) =>
            route.fulfill({
                status: 200,
                contentType: 'image/svg+xml',
                body: '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1" />',
            })
        );

        const metrics = new MetricsPage(page);
        await metrics.openFirstModal();
        await expect.poll(() => metrics.modalCoversNavbar()).toBe(true);
        await metrics.closeModal();
    });
});
