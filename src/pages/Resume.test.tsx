import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { SKILLS } from '../data/skills';
import { LanguageProvider } from '../i18n';
import { Resume } from './Resume';

function renderPage() {
    window.localStorage.setItem('portfolio:lang', 'es');
    return render(
        <MemoryRouter initialEntries={['/resume']}>
            <LanguageProvider>
                <Resume />
            </LanguageProvider>
        </MemoryRouter>
    );
}

describe('Resume', () => {
    it('debe marcar la página activa y mostrar las secciones principales', () => {
        const { container } = renderPage();

        expect(container.querySelector('[data-page="resume"]')).toHaveClass('active');
        expect(screen.getByRole('heading', { name: 'Currículum' })).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Educación' })).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Experiencia' })).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Mis habilidades' })).toBeInTheDocument();
    });

    it('debe renderizar todas las tarjetas de skills', () => {
        const { container } = renderPage();
        const expectedSkills = SKILLS.reduce((total, group) => total + group.skills.length, 0);

        expect(container.querySelectorAll('.skills-card')).toHaveLength(expectedSkills);
        expect(screen.getAllByRole('img').length).toBeGreaterThan(0);
    });

    it('debe renderizar en inglés', () => {
        window.localStorage.setItem('portfolio:lang', 'en');
        const { container } = render(
            <MemoryRouter initialEntries={['/resume']}>
                <LanguageProvider>
                    <Resume />
                </LanguageProvider>
            </MemoryRouter>
        );
        expect(container.querySelector('[data-page="resume"]')).toBeInTheDocument();
    });
});
