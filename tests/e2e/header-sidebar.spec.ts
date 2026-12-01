import { test } from './fixtures';
import { AppPage } from './pages/AppPage';
import { HeaderComponent } from './pages/HeaderComponent';

test.describe('Header Sidebar Responsive', () => {
    test.beforeEach(async ({ page }) => {
        const app = new AppPage(page);
        await app.goto();
    });

    test('colapsa y expande el sidebar en móvil @mobile', async ({ page }) => {
        const header = new HeaderComponent(page);
        await header.expectCollapsed();
        await header.toggle();
        await header.expectExpanded();
        await header.toggle();
        await header.expectCollapsed();
    });

    test('permanece expandido en desktop', async ({ page }) => {
        const header = new HeaderComponent(page);
        await header.expectDesktopVisible();
    });
});
