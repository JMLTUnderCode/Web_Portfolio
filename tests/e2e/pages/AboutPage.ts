import { expect, type Locator, type Page } from '@playwright/test';
import { AppPage, ROUTES } from './AppPage';

export class AboutPage extends AppPage {
    readonly heading: Locator;
    readonly serviceHeading: Locator;

    constructor(page: Page) {
        super(page);
        this.heading = page.getByRole('heading', { level: 2, name: 'About me' });
        this.serviceHeading = page.getByRole('heading', { level: 3, name: "What I'm doing" });
    }

    async goto() {
        await super.goto(ROUTES.about);
    }

    async expectContent() {
        await expect(this.heading).toBeVisible();
        await expect(this.serviceHeading).toBeVisible();
    }
}
