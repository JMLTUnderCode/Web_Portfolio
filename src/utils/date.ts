const MONTHS_ES = [
    'enero',
    'febrero',
    'marzo',
    'abril',
    'mayo',
    'junio',
    'julio',
    'agosto',
    'septiembre',
    'octubre',
    'noviembre',
    'diciembre',
];

const MONTHS_EN = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
];

const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Formatea una fecha ISO (YYYY-MM-DD) como `Día número - Mes texto - Año número`.
 * Si la entrada no es una fecha ISO válida, se devuelve sin cambios.
 *
 * @param isoDate - Fecha en formato ISO corto.
 * @param lang - Idioma de los nombres de mes; español por defecto.
 * @returns Fecha legible o la entrada original si no se puede interpretar.
 */
export function formatLongDate(isoDate: string, lang: 'es' | 'en' = 'es'): string {
    const match = ISO_DATE_PATTERN.exec(isoDate);
    if (!match) return isoDate;

    const [, year, month, day] = match;
    const monthIndex = Number(month) - 1;
    const months = lang === 'en' ? MONTHS_EN : MONTHS_ES;
    const monthName = months[monthIndex];
    if (!monthName) return isoDate;

    return `${Number(day)} - ${monthName} - ${year}`;
}
