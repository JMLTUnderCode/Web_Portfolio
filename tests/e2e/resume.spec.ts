import { test } from './fixtures';
import { ResumePage } from './pages/ResumePage';

test.describe('Resume Page', () => {
    test('carga educación, experiencia y habilidades', async ({ page }) => {
        const resume = new ResumePage(page);
        await resume.goto();
        await resume.expectContent();
    });

    test('mantiene el contenido en móvil @mobile', async ({ page }) => {
        const resume = new ResumePage(page);
        await resume.goto();
        await resume.expectContent();
    });
});
