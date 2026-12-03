import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { METRICS } from '../data/metrics';
import { LanguageProvider } from '../i18n';
import { GitHub_Metrics } from './GitHub_Metrics';

function renderPage() {
    window.localStorage.setItem('portfolio:lang', 'es');
    return render(
        <MemoryRouter initialEntries={['/github_metrics']}>
            <LanguageProvider>
                <GitHub_Metrics />
            </LanguageProvider>
        </MemoryRouter>
    );
}

describe('GitHub_Metrics', () => {
    afterEach(() => {
        document.body.style.overflow = '';
    });

    it('debe marcar la página activa y renderizar una tarjeta por métrica', () => {
        const { container } = renderPage();

        expect(container.querySelector('[data-page="github_metrics"]')).toHaveClass('active');
        expect(container.querySelectorAll('.metric-open-btn')).toHaveLength(METRICS.length);
        expect(screen.getByRole('heading', { name: 'Métricas de GitHub' })).toBeInTheDocument();
    });

    it('debe ocultar el loader de una tarjeta cuando su imagen carga', () => {
        const { container } = renderPage();
        const image = screen.getByRole('img', { name: METRICS[0].title });
        const loader = image.previousElementSibling;

        expect(loader).toHaveClass('metric-img-loader');
        fireEvent.load(image);

        expect(image).toHaveClass('show');
        expect(container.querySelectorAll('.metric-img-loader')).toHaveLength(METRICS.length - 1);
    });

    it('debe abrir el modal con la métrica elegida y cerrarlo restaurando el overflow', async () => {
        const user = userEvent.setup();
        const { container } = renderPage();

        await user.click(screen.getByRole('button', { name: /Trofeos/ }));

        expect(document.body.style.overflow).toBe('hidden');
        const modalImage = container.querySelector('.metric-modal-img') as HTMLImageElement;
        expect(modalImage).toHaveAttribute('src', METRICS[1].url);
        expect(container.querySelector('.metric-modal-loader')).not.toBeNull();

        fireEvent.load(modalImage);
        expect(modalImage).toHaveClass('show');
        expect(container.querySelector('.metric-modal-loader')).toBeNull();

        fireEvent.click(container.querySelector('.metric-modal-close') as HTMLElement);
        await waitFor(() => expect(container.querySelector('.metric-modal')).toBeNull(), {
            timeout: 1000,
        });
        expect(document.body.style.overflow).toBe('');
    });

    it('debe renderizar en inglés', () => {
        window.localStorage.setItem('portfolio:lang', 'en');
        const { container } = render(
            <MemoryRouter initialEntries={['/github_metrics']}>
                <LanguageProvider>
                    <GitHub_Metrics />
                </LanguageProvider>
            </MemoryRouter>
        );
        expect(container.querySelector('[data-page="github_metrics"]')).toBeInTheDocument();
    });
});
