import { BASE_URL, CATEGORIES } from '../constants';
import type { Project } from '../types.d';

export const PROJECTS: Project[] = [
    {
        title: 'Portfolio Web',
        category: CATEGORIES.WEB_DEVELOPMENT,
        img: `${BASE_URL}assets/images/projects/project-web-portfolio.png`,
        alt: 'portfolio web',
        githubUrl: 'https://github.com/JMLTUnderCode/Web_Portfolio',
        projectUrl: 'https://jmltundercode.github.io/Web_Portfolio/#/about',
        description:
            'My personal portfolio website was created with React and TypeScript. I use most of the best coding practices and tips for frontend development (components, hooks, custom hooks, state, avoiding prop drilling, etc.).',
        state: 'Completed',
        last_update: '2026-01-02',
    },
    {
        title: 'React Course',
        category: CATEGORIES.YOUTUBE_COURSE,
        img: `${BASE_URL}assets/images/projects/project-reactCourse-midudev.png`,
        alt: 'react course',
        githubUrl: 'https://github.com/JMLTUnderCode/React_Course',
        description:
            'A collection of projects and exercises from a React course. Taught by developer and YouTuber MiduDev, who has years of experience and can be classified as a Senior Frontend Developer. This course focuses on short projects and interview-style development to help junior developers avoid common mistakes.',
        state: 'Developing',
        last_update: '2025-09-11',
    },
    {
        title: 'Clontube',
        category: CATEGORIES.WEB_DEVELOPMENT,
        img: `${BASE_URL}assets/images/projects/project-clontube.png`,
        alt: 'clontube',
        githubUrl: 'https://github.com/JMLTUnderCode/Clontube',
        projectUrl: 'https://jmltundercode.github.io/Clontube',
        description:
            'A YouTube clone built with modern web technologies. Specifically designed for React and TypeScript for hands-on frontend development. Additionally, backend development in Python using Django REST is integrated.',
        state: 'Developing',
        last_update: '2025-09-27',
    },
    {
        title: 'Dexel Survival Dungeon',
        category: CATEGORIES.GAME_DEVELOPMENT,
        img: `${BASE_URL}assets/images/projects/project-dexelSurvivalDungeon.png`,
        alt: 'dexel survival dungeon',
        githubUrl: 'https://github.com/JMLTUnderCode/Dexel_Survival_Dungeon',
        projectUrl: 'https://jmltundercode.github.io/Dexel_Survival_Dungeon',
        description:
            'A survival dungeon crawler. Developed entirely in Python, it integrates classic NPC movement and orientation mechanics. Game interfaces were developed from scratch. Entity behavior is controlled by artificial intelligence.',
        state: 'Developing',
        last_update: '2025-12-09',
    },
];
