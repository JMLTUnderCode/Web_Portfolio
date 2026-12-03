import { BASE_URL } from '../constants';
import type { SkillGroup } from '../types.d';

/** Orden de niveles usado para clasificar y ordenar habilidades. */
export const LEVEL_ORDER = ['Alto', 'Intermedio', 'Bajo'];

const levelRank = (level: string) => {
    const index = LEVEL_ORDER.indexOf(level);
    return index === -1 ? LEVEL_ORDER.length : index;
};

export const SKILLS: SkillGroup[] = [
    {
        category: 'Lenguajes de Programación',
        categoryEn: 'Programming Languages',
        skills: [
            {
                name: 'C++',
                logo: `${BASE_URL}assets/logo/logo-cpp.svg`,
                level: 'Alto',
                tagClass: 'nivel-alto',
            },
            {
                name: 'Python',
                logo: `${BASE_URL}assets/logo/logo-python.svg`,
                level: 'Alto',
                tagClass: 'nivel-alto',
            },
            {
                name: 'C',
                logo: `${BASE_URL}assets/logo/logo-c.svg`,
                level: 'Intermedio',
                tagClass: 'nivel-intermedio',
            },
            {
                name: 'LaTeX',
                logo: `${BASE_URL}assets/logo/logo-latex.svg`,
                level: 'Intermedio',
                tagClass: 'nivel-intermedio',
            },
            {
                name: 'HTML5',
                logo: `${BASE_URL}assets/logo/logo-html5.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
            {
                name: 'CSS3',
                logo: `${BASE_URL}assets/logo/logo-css3.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
            {
                name: 'PHP',
                logo: `${BASE_URL}assets/logo/logo-php.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
            {
                name: 'JavaScript',
                logo: `${BASE_URL}assets/logo/logo-javascript.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
            {
                name: 'TypeScript',
                logo: `${BASE_URL}assets/logo/logo-typescript.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
        ],
    },
    {
        category: 'Frameworks, Librerías y Herramientas',
        categoryEn: 'Frameworks, Libraries and Tools',
        skills: [
            {
                name: 'Visual Studio Code',
                logo: `${BASE_URL}assets/logo/logo-vscode.svg`,
                level: 'Alto',
                tagClass: 'nivel-alto',
            },
            {
                name: 'pnpm',
                logo: `${BASE_URL}assets/logo/logo-pnpm.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
            {
                name: 'Linux (Ubuntu)',
                logo: `${BASE_URL}assets/logo/logo-linux.svg`,
                level: 'Alto',
                tagClass: 'nivel-alto',
            },
            {
                name: 'GitHub',
                logo: `${BASE_URL}assets/logo/logo-github.svg`,
                level: 'Alto',
                tagClass: 'nivel-alto',
            },
            {
                name: 'Git',
                logo: `${BASE_URL}assets/logo/logo-git.svg`,
                level: 'Alto',
                tagClass: 'nivel-alto',
            },
            {
                name: 'Antigravity',
                logo: `${BASE_URL}assets/logo/logo-antigravity.svg`,
                level: 'Intermedio',
                tagClass: 'nivel-intermedio',
            },
            {
                name: 'Django',
                logo: `${BASE_URL}assets/logo/logo-django.svg`,
                level: 'Intermedio',
                tagClass: 'nivel-intermedio',
            },
            {
                name: 'Docker',
                logo: `${BASE_URL}assets/logo/logo-docker.svg`,
                level: 'Intermedio',
                tagClass: 'nivel-intermedio',
            },
            {
                name: 'Docker Compose',
                logo: `${BASE_URL}assets/logo/logo-dockercompose.svg`,
                level: 'Intermedio',
                tagClass: 'nivel-intermedio',
            },
            {
                name: 'Celery',
                logo: `${BASE_URL}assets/logo/logo-celery.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
            {
                name: 'Redis',
                logo: `${BASE_URL}assets/logo/logo-redis.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
            {
                name: 'Playwright',
                logo: `${BASE_URL}assets/logo/logo-playwright.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
            {
                name: 'Biome',
                logo: `${BASE_URL}assets/logo/logo-biome.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
            {
                name: 'Postman',
                logo: `${BASE_URL}assets/logo/logo-postman.svg`,
                level: 'Intermedio',
                tagClass: 'nivel-intermedio',
            },
            {
                name: 'React',
                logo: `${BASE_URL}assets/logo/logo-react.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
            {
                name: 'Node.js',
                logo: `${BASE_URL}assets/logo/logo-nodejs.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
            {
                name: 'GitLab',
                logo: `${BASE_URL}assets/logo/logo-gitlab.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
            {
                name: 'Matplotlib',
                logo: `${BASE_URL}assets/logo/logo-matplotlib.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
            {
                name: 'NumPy',
                logo: `${BASE_URL}assets/logo/logo-numpy.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
            {
                name: 'Pandas',
                logo: `${BASE_URL}assets/logo/logo-pandas.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
        ],
    },
    {
        category: 'Servicios Web y Bases de Datos',
        categoryEn: 'Web Services and Databases',
        skills: [
            {
                name: 'GitHub Pages',
                logo: `${BASE_URL}assets/logo/logo-githubpages.svg`,
                level: 'Intermedio',
                tagClass: 'nivel-intermedio',
            },
            {
                name: 'Neon',
                logo: `${BASE_URL}assets/logo/logo-neon.png`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
            {
                name: 'MongoDB Atlas',
                logo: `${BASE_URL}assets/logo/logo-mongodbatlas.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
            {
                name: 'Render',
                logo: `${BASE_URL}assets/logo/logo-render.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
            {
                name: 'Vercel',
                logo: `${BASE_URL}assets/logo/logo-vercel.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
            {
                name: 'PostgreSQL',
                logo: `${BASE_URL}assets/logo/logo-postgresql.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
            {
                name: 'MySQL',
                logo: `${BASE_URL}assets/logo/logo-mysql.svg`,
                level: 'Bajo',
                tagClass: 'nivel-bajo',
            },
        ],
    },
];

/**
 * Vista de las habilidades ordenada por nivel: Alto, luego Intermedio y al final Bajo.
 * El orden es estable, así que dentro de un mismo nivel se conserva el orden de definición.
 */
export const SKILLS_BY_LEVEL: SkillGroup[] = SKILLS.map((group) => ({
    ...group,
    skills: [...group.skills].sort((a, b) => levelRank(a.level) - levelRank(b.level)),
}));
