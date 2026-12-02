import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SOCIALS } from '../data/socials';
import Header from './Header';

vi.mock('./animation/Avatar3D', () => ({
    default: () => <div data-testid="avatar-3d" />,
}));

describe('Header', () => {
    it('debe alternar la visibilidad del sidebar y mostrar enlaces', async () => {
        const user = userEvent.setup();
        const { container } = render(<Header />);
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
});
