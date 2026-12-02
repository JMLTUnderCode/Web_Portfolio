import { describe, expect, it } from 'vitest';
import { formatLongDate } from './date';

describe('formatLongDate', () => {
    it('formatea una fecha ISO con día de dos dígitos', () => {
        expect(formatLongDate('2026-09-30')).toBe('30 - septiembre - 2026');
    });

    it('formatea una fecha ISO con día de un dígito sin ceros a la izquierda', () => {
        expect(formatLongDate('2025-01-05')).toBe('5 - enero - 2025');
    });

    it('devuelve la entrada intacta si no es una fecha ISO', () => {
        expect(formatLongDate('2026-9-30')).toBe('2026-9-30');
        expect(formatLongDate('')).toBe('');
    });

    it('devuelve la entrada intacta si el mes está fuera de rango', () => {
        expect(formatLongDate('2026-13-01')).toBe('2026-13-01');
    });
});
