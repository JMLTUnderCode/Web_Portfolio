import { BASE_URL } from '../constants';
import type { Metric } from '../types';

/** Métricas de GitHub que se muestran en tarjetas y en el modal. */
export const METRICS: Metric[] = [
    {
        title: 'Lenguajes más usados',
        titleEn: 'Most used languages',
        img: `${BASE_URL}assets/images/metrics/metric-most-used-language.png`,
        url: 'https://github-stats-extended.vercel.app/api/top-langs?username=JMLTUnderCode&langs_count=10&theme=great-gatsby',
        description: 'Lenguajes con más código en los repositorios públicos del perfil.',
        descriptionEn: 'Languages with the most code in the profile public repositories.',
    },
    {
        title: 'Trofeos',
        titleEn: 'Trophies',
        img: `${BASE_URL}assets/images/metrics/metric-trophies.png`,
        url: 'https://github-trophy-jagratadeb.vercel.app/?username=JMLTUnderCode&theme=radical&no-frame=false&margin-w=4&column=4&theme=dark_lover&margin-w=15&margin-h=15',
        description: 'Logros otorgados al perfil por actividad y contribuciones en GitHub.',
        descriptionEn:
            'Achievements awarded to the profile for activity and contributions on GitHub.',
    },
    {
        title: 'Estadísticas',
        titleEn: 'Statistics',
        img: `${BASE_URL}assets/images/metrics/metric-stats.png`,
        url: 'https://github-stats-extended.vercel.app/api?username=JMLTUnderCode&show=reviews%2Cdiscussions_started%2Cdiscussions_answered%2Cprs_merged%2Cprs_merged_percentage%2Cprs_commented%2Cprs_reviewed%2Cissues_commented%2Ccontributions%2Call_time_contribs&show_icons=true&include_all_commits=true&theme=vision-friendly-dark',
        description: 'Resumen de commits, pull requests y revisiones del perfil.',
        descriptionEn: 'Summary of commits, pull requests and reviews of the profile.',
    },
    {
        title: 'Racha',
        titleEn: 'Streak',
        img: `${BASE_URL}assets/images/metrics/metric-streak.png`,
        url: 'https://github-readme-streak-stats.herokuapp.com?user=JMLTUnderCode&theme=vision-friendly-dark&border_radius=5&date_format=j%20M%5B%20Y%5D&mode=weekly&card_width=595&card_height=294',
        description: 'Días consecutivos con actividad registrada en GitHub.',
        descriptionEn: 'Consecutive days with activity recorded on GitHub.',
    },
    {
        title: 'Contribuciones',
        titleEn: 'Contributions',
        img: `${BASE_URL}assets/images/metrics/metric-contributions.png`,
        url: `${BASE_URL}assets/images/metrics/contributions.png`,
        description: 'Contribuciones del perfil ordenadas por repositorio.',
        descriptionEn: 'Profile contributions ordered by repository.',
    },
    {
        title: 'Gráfica de actividad',
        titleEn: 'Activity graph',
        img: `${BASE_URL}assets/images/metrics/metric-contributions-graph.png`,
        url: 'https://github-readme-activity-graph.ashutosh-dwivedi0710.workers.dev/graph?username=JMLTUnderCode&bg_color=000000&border_color=ffffff&title_color=d49404&color=d49404&line=d49404&point=d49404&area_color=d49404&area=true&grid=false&days=20&radius=5',
        description: 'Actividad de commits de los últimos 15 días.',
        descriptionEn: 'Commit activity of the last 15 days.',
    },
];
