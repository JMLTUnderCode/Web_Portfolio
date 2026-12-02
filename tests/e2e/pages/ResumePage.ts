import { expect, type Locator, type Page } from '@playwright/test';
import { AppPage, ROUTES } from './AppPage';

export class ResumePage extends AppPage {
    readonly heading: Locator;
    readonly educationHeading: Locator;
    readonly experienceHeading: Locator;
    readonly skillsHeading: Locator;

    constructor(page: Page) {
        super(page);
        this.heading = page.getByRole('heading', { level: 2, name: 'Currículum' });
        this.educationHeading = page.getByRole('heading', { level: 3, name: 'Educación' });
        this.experienceHeading = page.getByRole('heading', { level: 3, name: 'Experiencia' });
        this.skillsHeading = page.getByRole('heading', { level: 3, name: 'Mis habilidades' });
    }

    async goto() {
        await super.goto(ROUTES.resume);
    }

    async expectContent() {
        await expect(this.heading).toBeVisible();
        await expect(this.educationHeading).toBeVisible();
        await expect(this.experienceHeading).toBeVisible();
        await expect(this.skillsHeading).toBeVisible();
    }
}
