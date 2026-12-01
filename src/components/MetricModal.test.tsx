import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { MetricModal } from './MetricModal';

describe('MetricModal', () => {
    it('debe mostrar el loader y ocultar la imagen hasta que cargue', () => {
        const setImgLoaded = vi.fn();
        const handleCloseModal = vi.fn();
        const { container } = render(
            <MetricModal
                modalUrl="https://example.test/metric.png"
                imgLoaded={false}
                handleCloseModal={handleCloseModal}
                setImgLoaded={setImgLoaded}
            />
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
            <MetricModal
                modalUrl="https://example.test/metric.png"
                imgLoaded
                handleCloseModal={handleCloseModal}
                setImgLoaded={setImgLoaded}
            />
        );

        const image = screen.getByRole('img', { name: 'Metric Modal' });
        expect(image).toBeVisible();
        expect(image).toHaveClass('show');
        expect(image).toHaveAttribute('src', 'https://example.test/metric.png');
        expect(container.querySelector('.metric-modal-loader')).toBeNull();

        fireEvent.click(container.querySelector('.metric-modal-close') as HTMLElement);
        expect(handleCloseModal).toHaveBeenCalledOnce();
    });
});
