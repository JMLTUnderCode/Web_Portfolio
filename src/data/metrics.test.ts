import { describe, expect, it } from 'vitest';
import type { Metric } from '../types.d';
import { METRICS } from './metrics';

describe('Métricas - integridad referencial', () => {
    it('debe tener al menos una métrica', () => {
        expect(METRICS.length).toBeGreaterThan(0);
    });

    it('cada métrica debe cumplir con la interfaz Metric', () => {
        METRICS.forEach((metrica: Metric) => {
            expect(typeof metrica.title).toBe('string');
            expect(typeof metrica.img).toBe('string');
            expect(typeof metrica.url).toBe('string');
            expect(typeof metrica.description).toBe('string');
            expect(metrica.img).toContain('assets/');
        });
    });
});
