import { test as base, expect } from '@playwright/test';

type DiagnosticsFixture = {
    diagnostics: string[];
};

export const test = base.extend<DiagnosticsFixture>({
    diagnostics: [
        async ({ baseURL, page }, use) => {
            const errors: string[] = [];

            page.on('pageerror', (error) => {
                errors.push(`pageerror: ${error.message}`);
            });

            page.on('console', (message) => {
                if (message.type() === 'error') {
                    errors.push(`console: ${message.text()}`);
                }
            });

            page.on('response', (response) => {
                const url = response.url();
                if (baseURL && url.startsWith(baseURL) && response.status() >= 400) {
                    errors.push(`http ${response.status()}: ${url}`);
                }
            });

            await use(errors);
            expect(errors, `Errores detectados en la página:\n${errors.join('\n')}`).toEqual([]);
        },
        { auto: true },
    ],
});

export { expect } from '@playwright/test';
