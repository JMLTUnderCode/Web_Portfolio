import React from 'react';
import { IoChevronDown } from 'react-icons/io5';
import { ProjectsList } from '../components/ProjectsList';
import { CATEGORIES } from '../constants';
import { useLanguage } from '../i18n';

const CATEGORY_LABELS: Record<string, { en: string; es: string }> = {
    todos: { en: 'All', es: 'Todos' },
    'desarrollo web': { en: 'Web Development', es: 'Desarrollo Web' },
    cursos: { en: 'Courses', es: 'Cursos' },
    'desarrollo de juegos': { en: 'Game Development', es: 'Desarrollo de Juegos' },
    automatización: { en: 'Automation', es: 'Automatización' },
    herramientas: { en: 'Tooling', es: 'Herramientas' },
};

/** Filtros de proyectos para escritorio y móvil. */
export function FilterProjects() {
    const { lang } = useLanguage();
    const [selectedCategory, setSelectedCategory] = React.useState(CATEGORIES.ALL);
    const [ShowFilters, setShowFilters] = React.useState(false);

    const labelFor = (cat: string) => CATEGORY_LABELS[cat]?.[lang] ?? cat;

    const handleSelectionFilter = (category: string) => {
        setSelectedCategory(category);
        setShowFilters(false);
    };

    const handleOpenFilters = () => {
        setShowFilters(!ShowFilters);
    };

    return (
        <>
            <ul className="filter-list" data-testid="filter-list">
                {Object.values(CATEGORIES).map((cat: string) => (
                    <li className="filter-item" key={cat}>
                        <button
                            type="button"
                            className={selectedCategory === cat ? 'active' : ''}
                            onClick={() => setSelectedCategory(cat)}
                            data-filter-btn
                        >
                            {labelFor(cat)}
                        </button>
                    </li>
                ))}
            </ul>

            <div className="filter-select-box">
                <button
                    type="button"
                    className={`filter-select ${ShowFilters ? 'active' : ''}`}
                    data-select
                    onClick={handleOpenFilters}
                >
                    <div className="select-value" data-selecct-value>
                        {labelFor(selectedCategory)}
                    </div>
                    <div className="select-icon">
                        <IoChevronDown />
                    </div>
                </button>
                {ShowFilters && (
                    <ul className="select-list">
                        {Object.values(CATEGORIES).map((cat) => (
                            <li className="select-item" key={cat}>
                                <button
                                    data-select-item
                                    type="button"
                                    onClick={() => handleSelectionFilter(cat)}
                                >
                                    {labelFor(cat)}
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <ProjectsList category={selectedCategory} />
        </>
    );
}
