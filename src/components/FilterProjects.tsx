import React from 'react';
import { IoChevronDown } from 'react-icons/io5';
import { ProjectsList } from '../components/ProjectsList';
import { CATEGORIES } from '../constants';

export function FilterProjects() {
    const [selectedCategory, setSelectedCategory] = React.useState(CATEGORIES.ALL);
    const [ShowFilters, setShowFilters] = React.useState(false);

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
                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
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
                        {selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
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
                                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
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
