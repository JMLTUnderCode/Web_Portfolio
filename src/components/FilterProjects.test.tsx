import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CATEGORIES } from '../constants';
import { PROJECTS } from '../data/projects';
import { FilterProjects } from './FilterProjects';

describe('FilterProjects - filtrado por categoría', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    afterEach(() => {
        document.body.style.overflow = '';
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
            .map((button) => button.textContent);
        Object.values(CATEGORIES).forEach((category) => {
            expect(buttonNames).toContain(category.charAt(0).toUpperCase() + category.slice(1));
        });
    });

    it('debe mostrar todos los proyectos por defecto', () => {
        const { container } = render(<FilterProjects />);
        const projectItems = container.querySelectorAll('[data-filter-item]');
        expect(projectItems).toHaveLength(PROJECTS.length);
        expect(
            container.querySelectorAll(`[data-category="${CATEGORIES.WEB_DEVELOPMENT}"]`)
        ).toHaveLength(2);
    });

    it('debe filtrar proyectos al elegir una categoría en el selector', async () => {
        const user = userEvent.setup();
        const { container } = render(<FilterProjects />);
        const select = container.querySelector<HTMLButtonElement>(
            '[data-select]'
        ) as HTMLButtonElement;

        await user.click(select);
        expect(select).toHaveClass('active');
        const selectList = container.querySelector<HTMLElement>('.select-list') as HTMLElement;
        expect(within(selectList).getAllByRole('button')).toHaveLength(
            Object.values(CATEGORIES).length
        );

        await user.click(within(selectList).getByRole('button', { name: 'Web development' }));
        expect(container.querySelector('[data-selecct-value]')).toHaveTextContent(
            'Web development'
        );
        expect(container.querySelector('.select-list')).toBeNull();
        expect(select).not.toHaveClass('active');
        expect(container.querySelectorAll('[data-filter-item]')).toHaveLength(2);
        expect(
            within(screen.getByTestId('filter-list')).getByRole('button', {
                name: 'Web development',
            })
        ).toHaveClass('active');
    });

    it('debe mostrar una lista vacía para una categoría sin proyectos', async () => {
        const user = userEvent.setup();
        const { container } = render(<FilterProjects />);

        await user.click(
            within(screen.getByTestId('filter-list')).getByRole('button', {
                name: 'Udemy course',
            })
        );

        expect(container.querySelectorAll('[data-filter-item]')).toHaveLength(0);
    });

    it('debe abrir y cerrar el modal del proyecto restaurando el overflow', async () => {
        const user = userEvent.setup();
        const { container } = render(<FilterProjects />);
        const projectLink = screen
            .getByRole('heading', { name: 'Portfolio Web' })
            .closest('.project-link') as HTMLElement;

        await user.click(projectLink);

        expect(document.body.style.overflow).toBe('hidden');
        const modal = container.querySelector<HTMLElement>('.project-modal') as HTMLElement;
        expect(within(modal).getByRole('heading', { name: 'Portfolio Web' })).toBeInTheDocument();
        expect(within(modal).getByText('State: Completed')).toBeInTheDocument();
        expect(within(modal).getByRole('link', { name: /github/i })).toHaveAttribute(
            'href',
            PROJECTS[0].githubUrl
        );
        expect(within(modal).getByRole('link', { name: /live demo/i })).toHaveAttribute(
            'href',
            PROJECTS[0].projectUrl
        );

        await user.click(within(modal).getByRole('button'));
        await waitFor(() => expect(container.querySelector('.project-modal')).toBeNull(), {
            timeout: 1000,
        });
        expect(document.body.style.overflow).toBe('');
    });
});
