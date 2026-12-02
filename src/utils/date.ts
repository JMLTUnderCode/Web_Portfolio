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

const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Formatea una fecha ISO (YYYY-MM-DD) como `Día número - Mes texto - Año número`.
 * Si la entrada no es una fecha ISO válida, se devuelve sin cambios.
 */
export function formatLongDate(isoDate: string): string {
    const match = ISO_DATE_PATTERN.exec(isoDate);
    if (!match) return isoDate;

    const [, year, month, day] = match;
    const monthIndex = Number(month) - 1;
    const monthName = MONTHS_ES[monthIndex];
    if (!monthName) return isoDate;

    return `${Number(day)} - ${monthName} - ${year}`;
}
