import { expect, type Locator, type Page } from '@playwright/test';
import { AppPage, ROUTES } from './AppPage';

export const METRIC_TITLES = [
    'Lenguajes más usados',
    'Trofeos',
    'Estadísticas',
    'Racha',
    'Contribuciones',
    'Gráfica de actividad',
] as const;

export const FIRST_CARD_SELECTOR = '[data-page="github_metrics"] .metric-open-btn';
export const FIRST_CARD_ICON_SELECTOR =
    '[data-page="github_metrics"] .metric-open-btn .project-item-icon-box';
export const FIRST_CARD_IMAGE_SELECTOR =
    '[data-page="github_metrics"] .metric-open-btn .metric-img';

export class MetricsPage extends AppPage {
    readonly cards: Locator;
    readonly images: Locator;
    readonly overlay: Locator;
    readonly modal: Locator;
    readonly closeButton: Locator;

    constructor(page: Page) {
        super(page);
        this.cards = page.locator('[data-page="github_metrics"] .metric-open-btn');
        this.images = page.locator('[data-page="github_metrics"] .metric-img');
        this.overlay = page.locator('.metric-modal-overlay');
        this.modal = page.locator('.metric-modal');
        this.closeButton = page.locator('.metric-modal-close');
    }

    async goto() {
        await super.goto(ROUTES.metrics);
    }

    card(title: string) {
        return this.cards.filter({
            has: this.page.getByRole('heading', { name: title, exact: true }),
        });
    }

    async expectImagesLoaded() {
        await expect(this.images).toHaveCount(METRIC_TITLES.length);
        await this.page.evaluate(() => {
            const images = document.querySelectorAll<HTMLImageElement>(
                '[data-page="github_metrics"] .metric-img'
            );
            images.forEach((image) => {
                image.loading = 'eager';
                image.scrollIntoView({ block: 'center' });
            });
        });

        for (let index = 0; index < METRIC_TITLES.length; index += 1) {
            await expect
                .poll(
                    () =>
                        this.page.evaluate((position) => {
                            const images = document.querySelectorAll<HTMLImageElement>(
                                '[data-page="github_metrics"] .metric-img'
                            );
                            const image = images[position];
                            if (!image) return false;
                            image.loading = 'eager';
                            return image.complete && image.naturalWidth > 0;
                        }, index),
                    { timeout: 15000 }
                )
                .toBe(true);
        }
    }

    async getOpacity(selector: string) {
        return this.page.evaluate((value) => {
            const element = document.querySelector(value);
            if (!element) throw new Error(`No element found for ${value}`);
            return Number(getComputedStyle(element).opacity);
        }, selector);
    }

    async getScale(selector: string) {
        return this.page.evaluate((value) => {
            const element = document.querySelector(value);
            if (!element) throw new Error(`No element found for ${value}`);
            const transform = getComputedStyle(element).transform;
            return transform === 'none' ? 1 : new DOMMatrix(transform).a;
        }, selector);
    }

    async hoverFirstCard() {
        const point = await this.page.evaluate(async (selector) => {
            const element = document.querySelector(selector);
            if (!element) throw new Error(`No element found for ${selector}`);
            element.scrollIntoView({ block: 'center', behavior: 'instant' });

            await new Promise<void>((resolve) => {
                requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
            });

            const animations: Animation[] = [];
            let node: Element | null = element;
            while (node) {
                animations.push(...node.getAnimations());
                node = node.parentElement;
            }
            await Promise.all(
                animations.map((animation) => animation.finished.catch(() => undefined))
            );

            const rect = element.getBoundingClientRect();
            return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        }, FIRST_CARD_SELECTOR);
        await this.page.mouse.move(0, 0);
        await this.page.mouse.move(point.x, point.y);
    }

    async openFirstModal() {
        await this.cards.first().click();
        await expect(this.overlay).toBeVisible();
        await expect(this.modal).toBeVisible();
    }

    async closeModal() {
        await this.closeButton.click();
        await expect(this.overlay).toHaveCount(0);
        await expect.poll(() => this.page.evaluate(() => document.body.style.overflow)).toBe('');
    }
}
