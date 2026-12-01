import { expect, type Locator, type Page } from '@playwright/test';

export const ROUTES = {
    about: '/about',
    resume: '/resume',
    metrics: '/github_metrics',
    projects: '/projects',
} as const;

export class AppPage {
    readonly page: Page;
    readonly navbar: Locator;
    readonly sidebar: Locator;

    constructor(page: Page) {
        this.page = page;
        this.navbar = page.getByRole('navigation');
        this.sidebar = page.locator('[data-sidebar]');
    }

    async goto(route: string = ROUTES.about) {
        await this.page.goto(`#${route}`);
        await expect(this.page).toHaveURL(new RegExp(`#${route}$`));
        await expect(this.page.locator(`[data-page="${route.slice(1)}"]`)).toBeVisible();
    }

    navLink(name: string) {
        return this.navbar.getByRole('link', { name, exact: true });
    }

    async navigateTo(name: string, route: string) {
        await this.navLink(name).click();
        await expect(this.page).toHaveURL(new RegExp(`#${route}$`));
        await expect(this.page.locator(`[data-page="${route.slice(1)}"]`)).toBeVisible();
    }
}
