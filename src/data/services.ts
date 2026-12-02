import { BASE_URL } from '../constants';
import type { Service } from '../types.d';

export const SERVICES: Service[] = [
    {
        icon: `${BASE_URL}assets/icons/icon-software.svg`,
        alt: 'Icono de desarrollo de software',
        title: 'Desarrollo de Software',
        text: 'Diseño y construyo aplicaciones en Python y TypeScript, con pruebas automatizadas y un pipeline de CI/CD que valida cada cambio antes de publicarlo.',
    },
    {
        icon: `${BASE_URL}assets/icons/icon-dev.svg`,
        alt: 'Icono de desarrollo web',
        title: 'Desarrollo Full Stack',
        text: 'Cubro el frontend y el backend de un producto: interfaces en React, APIs REST en Django y persistencia en PostgreSQL.',
    },
    /*{
        icon: `${BASE_URL}assets/icons/icon-mobile.svg`,
        alt: 'Icono de desarrollo móvil',
        title: 'Desarrollo Móvil',
        text: 'Diseño y desarrollo aplicaciones móviles intuitivas y funcionales, enfocadas en la experiencia del usuario y la optimización para diferentes dispositivos.',
    },*/
    {
        icon: `${BASE_URL}assets/icons/icon-database.svg`,
        alt: 'Icono de bases de datos',
        title: 'Bases de Datos',
        text: 'Modelo esquemas relacionales en PostgreSQL, escribo consultas y migraciones, y cuido la integridad de los datos.',
    },
    {
        icon: `${BASE_URL}assets/icons/icon-github.svg`,
        alt: 'Icono de gestión en GitHub',
        title: 'Gestión en GitHub',
        text: 'Organizo repositorios, revisiones y flujos de trabajo en GitHub, con control de versiones y validaciones automáticas en cada PR.',
    },
    {
        icon: `${BASE_URL}assets/icons/icon-ai.svg`,
        alt: 'Icono de desarrollo con agentes de IA',
        title: 'Desarrollo con Agentes de IA',
        text: 'Integro agentes de IA en el flujo de desarrollo: automatización de tareas, revisión de código asistida y configuración de herramientas como Claude Code, Codex y Antigravity.',
    },
    {
        icon: `${BASE_URL}assets/icons/icon-automation.svg`,
        alt: 'Icono de automatizaciones',
        title: 'Automatizaciones',
        text: 'Automatizo flujos de trabajo con scripts, tareas programadas e integración entre servicios: reduzco el trabajo manual y hago que cada proceso sea repetible y verificable.',
    },
];
