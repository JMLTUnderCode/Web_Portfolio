import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

vi.mock('ldrs/react', () => ({
    Trefoil: () => <div data-testid="trefoil" />,
}));

afterEach(cleanup);

// Mock IntersectionObserver (usado por FadeInUpOnScroll, SlideInRightOnScroll)
class MockIntersectionObserver implements IntersectionObserver {
    readonly root = null;
    readonly rootMargin = '0px';
    readonly thresholds = [];

    observe = vi.fn();
    unobserve = vi.fn();
    disconnect = vi.fn();
    takeRecords = vi.fn(() => []);
}

globalThis.IntersectionObserver = MockIntersectionObserver;

// Mock ResizeObserver (usado por componentes scroll)
class MockResizeObserver implements ResizeObserver {
    observe = vi.fn();
    unobserve = vi.fn();
    disconnect = vi.fn();
}

globalThis.ResizeObserver = MockResizeObserver;

// Mock window.matchMedia (usado por ScrollToTop y componentes responsivos)
Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
    })),
});

// Mock window.scrollTo (usado por ScrollToTop)
window.scrollTo = vi.fn();

// Mock @react-three/fiber y @react-three/drei (sin contexto WebGL real)
vi.mock('@react-three/fiber', () => ({
    Canvas: ({ children }: { children: React.ReactNode }) => (
        <div data-testid="canvas">{children}</div>
    ),
    useFrame: vi.fn(),
    useThree: vi.fn(() => ({
        camera: { position: { set: vi.fn() }, lookAt: vi.fn() },
        gl: { domElement: document.createElement('canvas') },
        size: { width: 800, height: 600 },
    })),
}));

vi.mock('@react-three/drei', () => ({
    Group: ({ children }: { children: React.ReactNode }) => (
        <div data-testid="group">{children}</div>
    ),
    Text: ({ children }: { children: React.ReactNode }) => <div data-testid="text">{children}</div>,
    OrbitControls: () => null,
    Stars: () => null,
}));
