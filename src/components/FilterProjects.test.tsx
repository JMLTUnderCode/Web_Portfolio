import { render, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CATEGORIES } from '../constants';
import { FilterProjects } from './FilterProjects';

describe('FilterProjects - filtrado por categoría', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('debe renderizar todos los filtros de categoría', () => {
        const { container } = render(<FilterProjects />);
        const filterList = container.querySelector('[data-testid="filter-list"]') as HTMLElement;
        const buttons = within(filterList).getAllByRole('button');
        expect(buttons.length).toBe(Object.values(CATEGORIES).length);
    });

    it('debe tener botón para cada categoría de CATEGORIES', () => {
        const { container } = render(<FilterProjects />);
        const filterList = container.querySelector('[data-testid="filter-list"]') as HTMLElement;
        const buttonNames = within(filterList)
            .getAllByRole('button')
            .map((b) => b.textContent);
        Object.values(CATEGORIES).forEach((cat) => {
            expect(buttonNames).toContain(cat.charAt(0).toUpperCase() + cat.slice(1));
        });
    });

    it('debe mostrar ProjectsList con proyectos', () => {
        const { container } = render(<FilterProjects />);
        const projectItems = container.querySelectorAll('[data-filter-item]');
        expect(projectItems.length).toBeGreaterThan(0);
    });
});
