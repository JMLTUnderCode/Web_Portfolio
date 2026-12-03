import { BASE_URL } from '../constants';
import type { Service } from '../types.d';

/** Servicios profesionales con contenido bilingüe. */
export const SERVICES: Service[] = [
    {
        icon: `${BASE_URL}assets/icons/icon-software.svg`,
        alt: 'Icono de desarrollo de software',
        altEn: 'Software development icon',
        title: 'Desarrollo de Software',
        titleEn: 'Software Development',
        text: 'Diseño y construyo aplicaciones en Python y TypeScript, con pruebas automatizadas y un pipeline de CI/CD que valida cada cambio antes de publicarlo.',
        textEn: 'I design and build applications in Python and TypeScript, with automated tests and a CI/CD pipeline that validates every change before publishing.',
    },
    {
        icon: `${BASE_URL}assets/icons/icon-dev.svg`,
        alt: 'Icono de desarrollo web',
        altEn: 'Web development icon',
        title: 'Desarrollo Full Stack',
        titleEn: 'Full Stack Development',
        text: 'Cubro el frontend y el backend de un producto: interfaces en React, APIs REST en Django y persistencia en PostgreSQL.',
        textEn: 'I cover both frontend and backend of a product: React interfaces, Django REST APIs and PostgreSQL persistence.',
    },
    /*{
        icon: `${BASE_URL}assets/icons/icon-mobile.svg`,
        alt: 'Icono de desarrollo móvil',
        altEn: 'Mobile development icon',
        title: 'Desarrollo Móvil',
        titleEn: 'Mobile Development',
        text: 'Diseño y desarrollo aplicaciones móviles intuitivas y funcionales, enfocadas en la experiencia del usuario y la optimización para diferentes dispositivos.',
        textEn: 'I design and develop intuitive, functional mobile applications focused on user experience and optimization for different devices.',
    },*/
    {
        icon: `${BASE_URL}assets/icons/icon-database.svg`,
        alt: 'Icono de bases de datos',
        altEn: 'Databases icon',
        title: 'Bases de Datos',
        titleEn: 'Databases',
        text: 'Modelo esquemas relacionales en PostgreSQL, escribo consultas y migraciones, y cuido la integridad de los datos.',
        textEn: 'I model relational schemas in PostgreSQL, write queries and migrations, and take care of data integrity.',
    },
    {
        icon: `${BASE_URL}assets/icons/icon-github.svg`,
        alt: 'Icono de gestión en GitHub',
        altEn: 'GitHub management icon',
        title: 'Gestión en GitHub',
        titleEn: 'GitHub Management',
        text: 'Organizo repositorios, revisiones y flujos de trabajo en GitHub, con control de versiones y validaciones automáticas en cada PR.',
        textEn: 'I organize repositories, reviews and workflows on GitHub, with version control and automated validations on every PR.',
    },
    {
        icon: `${BASE_URL}assets/icons/icon-ai.svg`,
        alt: 'Icono de desarrollo con agentes de IA',
        altEn: 'AI agents development icon',
        title: 'Desarrollo con Agentes de IA',
        titleEn: 'AI Agent Development',
        text: 'Integro agentes de IA en el flujo de desarrollo: automatización de tareas, revisión de código asistida y configuración de herramientas como Claude Code, Codex y Antigravity.',
        textEn: 'I integrate AI agents into the development workflow: task automation, assisted code review and configuration of tools like Claude Code, Codex and Antigravity.',
    },
    {
        icon: `${BASE_URL}assets/icons/icon-automation.svg`,
        alt: 'Icono de automatizaciones',
        altEn: 'Automations icon',
        title: 'Automatizaciones',
        titleEn: 'Automations',
        text: 'Automatizo flujos de trabajo con scripts, tareas programadas e integración entre servicios: reduzco el trabajo manual y hago que cada proceso sea repetible y verificable.',
        textEn: 'I automate workflows with scripts, scheduled tasks and service integration: I reduce manual work and make every process repeatable and verifiable.',
    },
];
