import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { SKILLS } from '../data/skills';
import { Resume } from './Resume';

function renderPage() {
    return render(
        <MemoryRouter initialEntries={['/resume']}>
            <Resume />
        </MemoryRouter>
    );
}

describe('Resume', () => {
    it('debe marcar la página activa y mostrar las secciones principales', () => {
        const { container } = renderPage();

        expect(container.querySelector('[data-page="resume"]')).toHaveClass('active');
        expect(screen.getByRole('heading', { name: 'Resume' })).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Education' })).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Experience' })).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'My Skills' })).toBeInTheDocument();
    });

    it('debe renderizar todas las tarjetas de skills', () => {
        const { container } = renderPage();
        const expectedSkills = SKILLS.reduce((total, group) => total + group.skills.length, 0);

        expect(container.querySelectorAll('.skills-card')).toHaveLength(expectedSkills);
        expect(screen.getAllByRole('img').length).toBeGreaterThan(0);
    });
});
