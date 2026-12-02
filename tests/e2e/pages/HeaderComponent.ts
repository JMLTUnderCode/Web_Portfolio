import { expect, type Locator, type Page } from '@playwright/test';

export class HeaderComponent {
    readonly page: Page;
    readonly sidebar: Locator;
    readonly toggleButton: Locator;
    readonly expandedContent: Locator;
    readonly emailLink: Locator;
    readonly phoneLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.sidebar = page.locator('[data-sidebar]');
        this.toggleButton = page.locator('[data-sidebar-btn]');
        this.expandedContent = page.locator('.sidebar-info_more');
        this.emailLink = page.getByRole('link', { name: 'juniormiguel08062@gmail.com' });
        this.phoneLink = page.getByRole('link', { name: '+58 (412) 024-7180' });
    }

    async toggle() {
        await this.toggleButton.click();
    }

    async expectCollapsed() {
        await expect(this.sidebar).not.toHaveClass(/active/);
        await expect(this.expandedContent).toBeHidden();
    }

    async expectExpanded() {
        await expect(this.sidebar).toHaveClass(/active/);
        await expect(this.expandedContent).toBeVisible();
        await expect(this.page.getByRole('link', { name: 'Perfil de GitHub' })).toBeVisible();
        await expect(this.emailLink).toBeVisible();
        await expect(this.phoneLink).toBeVisible();
    }

    async expectDesktopVisible() {
        await expect(this.sidebar).toBeVisible();
        await expect(this.expandedContent).toBeVisible();
        await expect(this.emailLink).toBeVisible();
    }
}
