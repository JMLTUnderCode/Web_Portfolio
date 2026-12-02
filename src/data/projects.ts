import { BASE_URL, CATEGORIES } from '../constants';
import type { Project } from '../types.d';

export const PROJECTS: Project[] = [
    {
        title: 'ITBS Corp Notifier',
        category: CATEGORIES.AUTOMATION,
        img: `${BASE_URL}assets/images/projects/project-itbsCorpNotifier.png`,
        alt: 'notificador de tickets ITSM',
        description:
            'Integración entre la ITSM ServiceAide y Telegram: notificaciones de tickets en tiempo real, procesamiento asíncrono con Celery y Redis y siete servicios en Docker Compose. Proyecto profesional con repositorio privado.',
        state: 'Completado',
        last_update: '2026-09-30',
    },
    {
        title: 'Agent Skills Template',
        category: CATEGORIES.TOOLING,
        img: `${BASE_URL}assets/images/projects/project-agentSkillsTemplate.png`,
        alt: 'plantilla de agent skills',
        githubUrl: 'https://github.com/JMLTUnderCode/agent-skills-template',
        description:
            'Plantilla portable para proyectos con agentes de IA: AGENTS.md, contexto del proyecto e instalador TUI que agrega skills desde Skills Hub. Compatible con Claude Code, Codex, Cursor y Antigravity.',
        state: 'Mantenido',
        last_update: '2026-11-30',
    },
    {
        title: 'Skills Hub',
        category: CATEGORIES.TOOLING,
        img: `${BASE_URL}assets/images/projects/project-skillsHub.png`,
        alt: 'catálogo de skills',
        githubUrl: 'https://github.com/JMLTUnderCode/skills-hub',
        description:
            'Catálogo de skills para desarrollo full stack que extiende Claude Code; es la fuente que consume el instalador de Agent Skills Template.',
        state: 'Mantenido',
        last_update: '2026-11-30',
    },
    {
        title: 'Portfolio Web',
        category: CATEGORIES.WEB_DEVELOPMENT,
        img: `${BASE_URL}assets/images/projects/project-web-portfolio.png`,
        alt: 'portafolio web',
        githubUrl: 'https://github.com/JMLTUnderCode/Web_Portfolio',
        projectUrl: 'https://jmltundercode.github.io/Web_Portfolio/#/about',
        description:
            'Portafolio personal en React y TypeScript, con pruebas unitarias, pruebas E2E y validación automática en cada PR.',
        state: 'Completado',
        last_update: '2026-12-01',
    },
    {
        title: 'Clontube',
        category: CATEGORIES.WEB_DEVELOPMENT,
        img: `${BASE_URL}assets/images/projects/project-clontube.png`,
        alt: 'clontube',
        githubUrl: 'https://github.com/JMLTUnderCode/Clontube',
        projectUrl: 'https://jmltundercode.github.io/Clontube',
        description:
            'Clon de YouTube con catálogo de videos, reproductor propio y autenticación de usuarios. Frontend en React y TypeScript; backend en PHP y Django.',
        state: 'En desarrollo',
        last_update: '2025-09-27',
    },
    {
        title: 'Curso de React',
        category: CATEGORIES.COURSES,
        img: `${BASE_URL}assets/images/projects/project-reactCourse-midudev.png`,
        alt: 'curso de react',
        githubUrl: 'https://github.com/JMLTUnderCode/React_Course',
        description:
            'Ejercicios y proyectos cortos del curso de React de MiduDev: hooks, estado, renderizado y patrones de entrevista técnica.',
        state: 'En desarrollo',
        last_update: '2025-09-11',
    },
    {
        title: 'Dexel Survival Dungeon',
        category: CATEGORIES.GAME_DEVELOPMENT,
        img: `${BASE_URL}assets/images/projects/project-dexelSurvivalDungeon.png`,
        alt: 'dexel survival dungeon',
        githubUrl: 'https://github.com/JMLTUnderCode/Dexel_Survival_Dungeon',
        projectUrl: 'https://jmltundercode.github.io/Dexel_Survival_Dungeon',
        description:
            'Shooter roguelike 2D en pixel art, escrito en Python: mazmorras procedurales, IA de enemigos con máquinas de estados y pathfinding A*.',
        state: 'En desarrollo',
        last_update: '2025-12-09',
    },
];
