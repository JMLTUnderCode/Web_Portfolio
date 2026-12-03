import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LanguageProvider } from '../i18n';
import { MetricModal } from './MetricModal';

describe('MetricModal', () => {
    beforeEach(() => {
        window.localStorage.setItem('portfolio:lang', 'es');
    });
    it('debe mostrar el loader y ocultar la imagen hasta que cargue', () => {
        const setImgLoaded = vi.fn();
        const handleCloseModal = vi.fn();
        const { container } = render(
            <LanguageProvider>
                <MetricModal
                    modalUrl="https://example.test/metric.png"
                    imgLoaded={false}
                    handleCloseModal={handleCloseModal}
                    setImgLoaded={setImgLoaded}
                />
            </LanguageProvider>
        );

        const image = container.querySelector('img') as HTMLImageElement;
        expect(image).not.toBeVisible();
        expect(container.querySelector('.metric-modal-loader')).toBeInTheDocument();
        expect(screen.getByTestId('trefoil')).toBeInTheDocument();

        fireEvent.load(image);
        expect(setImgLoaded).toHaveBeenCalledWith(true);
    });

    it('debe mostrar la imagen cargada y permitir cerrar el modal', () => {
        const setImgLoaded = vi.fn();
        const handleCloseModal = vi.fn();
        const { container } = render(
            <LanguageProvider>
                <MetricModal
                    modalUrl="https://example.test/metric.png"
                    imgLoaded
                    handleCloseModal={handleCloseModal}
                    setImgLoaded={setImgLoaded}
                />
            </LanguageProvider>
        );

        const image = screen.getByRole('img', { name: 'Métrica' });
        expect(image).toBeVisible();
        expect(image).toHaveClass('show');
        expect(image).toHaveAttribute('src', 'https://example.test/metric.png');
        expect(container.querySelector('.metric-modal-loader')).toBeNull();

        fireEvent.click(container.querySelector('.metric-modal-close') as HTMLElement);
        expect(handleCloseModal).toHaveBeenCalledOnce();
    });

    it('debe renderizar en inglés', () => {
        window.localStorage.setItem('portfolio:lang', 'en');
        const setImgLoaded = vi.fn();
        const handleCloseModal = vi.fn();
        const { container } = render(
            <LanguageProvider>
                <MetricModal
                    modalUrl="https://example.test/metric.png"
                    imgLoaded
                    handleCloseModal={handleCloseModal}
                    setImgLoaded={setImgLoaded}
                />
            </LanguageProvider>
        );
        expect(container.querySelector('.metric-modal')).toBeInTheDocument();
    });
});
