import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { LanguageProvider } from '../i18n';
import Navbar from './Navbar';

describe('Navbar', () => {
    beforeEach(() => {
        window.localStorage.setItem('portfolio:lang', 'es');
    });
    it('debe marcar como activa la ruta inicial', () => {
        render(
            <MemoryRouter initialEntries={['/about']}>
                <LanguageProvider>
                    <Navbar />
                </LanguageProvider>
            </MemoryRouter>
        );

        expect(screen.getByRole('navigation')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Sobre mí' })).toHaveClass('active');
        expect(screen.getByRole('link', { name: 'Sobre mí' })).toHaveAttribute(
            'aria-current',
            'page'
        );
    });

    it('debe actualizar la ruta activa al navegar', async () => {
        const user = userEvent.setup();
        render(
            <MemoryRouter initialEntries={['/about']}>
                <LanguageProvider>
                    <Navbar />
                </LanguageProvider>
            </MemoryRouter>
        );

        await user.click(screen.getByRole('link', { name: 'Métricas de GitHub' }));

        expect(screen.getByRole('link', { name: 'Métricas de GitHub' })).toHaveClass('active');
        expect(screen.getByRole('link', { name: 'Métricas de GitHub' })).toHaveAttribute(
            'aria-current',
            'page'
        );
        expect(screen.getByRole('link', { name: 'Sobre mí' })).not.toHaveClass('active');
    });

    it('debe renderizar en inglés', () => {
        window.localStorage.setItem('portfolio:lang', 'en');
        render(
            <MemoryRouter initialEntries={['/about']}>
                <LanguageProvider>
                    <Navbar />
                </LanguageProvider>
            </MemoryRouter>
        );
        expect(screen.getByRole('navigation')).toBeInTheDocument();
    });
});
