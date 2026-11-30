import { describe, expect, it } from 'vitest';
import { CATEGORIES } from '../constants';
import type { Project } from '../types.d';
import { PROJECTS } from './projects';

describe('Proyectos - integridad referencial', () => {
    it('debe tener al menos un proyecto', () => {
        expect(PROJECTS.length).toBeGreaterThan(0);
    });

    it('cada proyecto debe tener categoría válida de CATEGORIES', () => {
        const categoriasValidas = Object.values(CATEGORIES);
        PROJECTS.forEach((proyecto) => {
            expect(categoriasValidas).toContain(proyecto.category);
        });
    });

    it('cada proyecto debe tener img que referencia a public/', () => {
        PROJECTS.forEach((proyecto) => {
            expect(proyecto.img).toContain('assets/');
        });
    });

    it('cada proyecto debe cumplir con la interfaz Project', () => {
        PROJECTS.forEach((proyecto: Project) => {
            expect(typeof proyecto.title).toBe('string');
            expect(typeof proyecto.category).toBe('string');
            expect(typeof proyecto.img).toBe('string');
            expect(typeof proyecto.alt).toBe('string');
            expect(typeof proyecto.state).toBe('string');
            expect(typeof proyecto.last_update).toBe('string');
        });
    });
});
