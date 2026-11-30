import { describe, expect, it } from 'vitest';
import type { Service } from '../types.d';
import { SERVICES } from './services';

describe('Servicios - integridad referencial', () => {
    it('debe tener al menos un servicio', () => {
        expect(SERVICES.length).toBeGreaterThan(0);
    });

    it('cada servicio debe cumplir con la interfaz Service', () => {
        SERVICES.forEach((servicio: Service) => {
            expect(typeof servicio.icon).toBe('string');
            expect(typeof servicio.alt).toBe('string');
            expect(typeof servicio.title).toBe('string');
            expect(typeof servicio.text).toBe('string');
            expect(servicio.icon).toContain('assets/');
        });
    });
});
