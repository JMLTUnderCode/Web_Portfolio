import { expect, type Locator, type Page } from '@playwright/test';
import { AppPage, ROUTES } from './AppPage';

const FIRST_PROJECT_ICON_SELECTOR =
    '[data-page="projects"] [data-filter-item] .project-link .project-item-icon-box';

export class ProjectsPage extends AppPage {
    readonly cards: Locator;
    readonly overlay: Locator;
    readonly modal: Locator;
    readonly modalTitle: Locator;

    constructor(page: Page) {
        super(page);
        this.cards = page.locator('[data-page="projects"] [data-filter-item]');
        this.overlay = page.locator('[data-page="projects"] .metric-modal-overlay');
        this.modal = page.locator('[data-page="projects"] .project-modal');
        this.modalTitle = page.locator('[data-page="projects"] .project-modal-title');
    }

    async goto() {
        await super.goto(ROUTES.projects);
    }

    card(title: string) {
        return this.cards.filter({
            has: this.page.getByRole('heading', { name: title, exact: true }),
        });
    }

    categoryCards(category: string) {
        return this.page.locator(
            `[data-page="projects"] [data-filter-item][data-category="${category}"]`
        );
    }

    async filterBy(label: string) {
        await this.page.locator('[data-page="projects"] [data-select]').click();
        await this.page
            .locator('[data-page="projects"] .select-list')
            .getByRole('button', { name: label, exact: true })
            .click();
    }

    async getFirstIconOpacity() {
        return this.page.evaluate((selector) => {
            const element = document.querySelector(selector);
            if (!element) throw new Error(`No element found for ${selector}`);
            return Number(getComputedStyle(element).opacity);
        }, FIRST_PROJECT_ICON_SELECTOR);
    }

    async openProject(title: string) {
        await this.card(title).locator('.project-link').click();
        await expect(this.modal).toBeVisible();
        await expect(this.modalTitle).toHaveText(title);
    }

    async closeModal() {
        await this.overlay.click({ position: { x: 5, y: 5 } });
        await expect(this.modal).toHaveCount(0);
        await expect.poll(() => this.page.evaluate(() => document.body.style.overflow)).toBe('');
    }
}
