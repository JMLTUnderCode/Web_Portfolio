import { test } from './fixtures';
import { AboutPage } from './pages/AboutPage';

test.describe('About Page', () => {
    test('carga el contenido principal', async ({ page }) => {
        const about = new AboutPage(page);
        await about.goto();
        await about.expectContent();
    });

    test('mantiene el contenido en móvil @mobile', async ({ page }) => {
        const about = new AboutPage(page);
        await about.goto();
        await about.expectContent();
    });
});
