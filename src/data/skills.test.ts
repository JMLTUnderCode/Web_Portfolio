import { describe, expect, it } from 'vitest';
import type { SkillGroup } from '../types.d';
import { SKILLS } from './skills';

describe('Skills - integridad referencial', () => {
    it('debe tener al menos un grupo de habilidades', () => {
        expect(SKILLS.length).toBeGreaterThan(0);
    });

    it('cada grupo debe tener categoría y skills no vacías', () => {
        SKILLS.forEach((grupo: SkillGroup) => {
            expect(typeof grupo.category).toBe('string');
            expect(grupo.category.length).toBeGreaterThan(0);
            expect(grupo.skills.length).toBeGreaterThan(0);
        });
    });

    it('cada skill debe tener nombre, logo, nivel y tagClass', () => {
        SKILLS.forEach((grupo: SkillGroup) => {
            grupo.skills.forEach((skill) => {
                expect(typeof skill.name).toBe('string');
                expect(typeof skill.logo).toBe('string');
                expect(typeof skill.level).toBe('string');
                expect(typeof skill.tagClass).toBe('string');
                expect(skill.logo).toContain('assets/');
            });
        });
    });
});
