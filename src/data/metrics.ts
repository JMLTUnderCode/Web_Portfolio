import { BASE_URL } from '../constants';
import type { Metric } from '../types';

export const METRICS: Metric[] = [
    {
        title: 'Lenguajes más usados',
        img: `${BASE_URL}assets/images/metrics/metric-most-used-language.png`,
        url: 'https://github-stats-extended.vercel.app/api/top-langs?username=JMLTUnderCode&langs_count=10&theme=great-gatsby',
        description: 'Lenguajes con más código en los repositorios públicos del perfil.',
    },
    {
        title: 'Trofeos',
        img: `${BASE_URL}assets/images/metrics/metric-trophies.png`,
        url: 'https://github-trophy-jagratadeb.vercel.app/?username=JMLTUnderCode&theme=radical&no-frame=false&margin-w=4&column=4&theme=dark_lover&margin-w=15&margin-h=15',
        description: 'Logros otorgados al perfil por actividad y contribuciones en GitHub.',
    },
    {
        title: 'Estadísticas',
        img: `${BASE_URL}assets/images/metrics/metric-stats.png`,
        url: 'https://github-stats-extended.vercel.app/api?username=JMLTUnderCode&show=reviews%2Cdiscussions_started%2Cdiscussions_answered%2Cprs_merged%2Cprs_merged_percentage%2Cprs_commented%2Cprs_reviewed%2Cissues_commented%2Ccontributions%2Call_time_contribs&show_icons=true&include_all_commits=true&theme=vision-friendly-dark',
        description: 'Resumen de commits, pull requests y revisiones del perfil.',
    },
    {
        title: 'Racha',
        img: `${BASE_URL}assets/images/metrics/metric-streak.png`,
        url: 'https://github-readme-streak-stats.herokuapp.com?user=JMLTUnderCode&theme=vision-friendly-dark&border_radius=5&date_format=j%20M%5B%20Y%5D&mode=weekly&card_width=595&card_height=294',
        description: 'Días consecutivos con actividad registrada en GitHub.',
    },
    {
        title: 'Contribuciones',
        img: `${BASE_URL}assets/images/metrics/metric-contributions.png`,
        url: `${BASE_URL}assets/images/metrics/contributions.png`,
        description: 'Contribuciones del perfil ordenadas por repositorio.',
    },
    {
        title: 'Gráfica de actividad',
        img: `${BASE_URL}assets/images/metrics/metric-contributions-graph.png`,
        url: 'https://github-readme-activity-graph.ashutosh-dwivedi0710.workers.dev/graph?username=JMLTUnderCode&bg_color=000000&border_color=ffffff&title_color=d49404&color=d49404&line=d49404&point=d49404&area_color=d49404&area=true&grid=false&days=20&radius=5',
        description: 'Actividad de commits de los últimos 15 días.',
    },
];
