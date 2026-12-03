import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SOCIALS } from '../data/socials';
import { LanguageProvider } from '../i18n';
import Header from './Header';

vi.mock('./animation/Avatar3D', () => ({
    default: () => <div data-testid="avatar-3d" />,
}));

describe('Header', () => {
    beforeEach(() => {
        window.localStorage.setItem('portfolio:lang', 'es');
    });
    it('debe alternar la visibilidad del sidebar y mostrar enlaces', async () => {
        const user = userEvent.setup();
        const { container } = render(
            <LanguageProvider>
                <Header />
            </LanguageProvider>
        );
        const sidebar = container.querySelector<HTMLElement>('[data-sidebar]') as HTMLElement;
        const toggle = screen.getByRole('button', { name: /mostrar contactos/i });

        await screen.findByTestId('avatar-3d');
        expect(sidebar).not.toHaveClass('active');
        expect(container.querySelectorAll('.social-link')).toHaveLength(SOCIALS.length);
        expect(screen.getByTitle('Perfil de GitHub')).toHaveAttribute('target', '_blank');
        expect(document.querySelector('a[href^="mailto:"]')).toBeInTheDocument();

        await user.click(toggle);
        expect(sidebar).toHaveClass('active');

        await user.click(toggle);
        expect(sidebar).not.toHaveClass('active');
    });

    it('debe renderizar en inglés', () => {
        window.localStorage.setItem('portfolio:lang', 'en');
        const { container } = render(
            <LanguageProvider>
                <Header />
            </LanguageProvider>
        );
        expect(container.querySelector('[data-sidebar]')).toBeInTheDocument();
    });
});
