import type React from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../i18n';

/** Navegación principal entre páginas y botón para alternar el idioma. */
/** Divide una etiqueta en líneas de no más de 10 caracteres sin cortar palabras. */
const splitLabel = (label: string): string[] => {
    const lines: string[] = [];
    let current = '';

    for (const word of label.split(' ')) {
        const next = current ? `${current} ${word}` : word;
        if (current && next.length > 10) {
            lines.push(current);
            current = word;
        } else {
            current = next;
        }
    }

    if (current) lines.push(current);
    return lines;
};

/** Navegación principal entre páginas y botón para alternar el idioma. */
const Navbar: React.FC = () => {
    const { lang, setLang, t } = useLanguage();
    const pages = [
        { url: 'about', name: t('nav.about') },
        { url: 'resume', name: t('nav.resume') },
        { url: 'github_metrics', name: t('nav.githubMetrics') },
        { url: 'projects', name: t('nav.projects') },
    ];

    return (
        <nav className="navbar">
            <ul className="navbar-list">
                {pages.map((page) => (
                    <li key={page.url} className="navbar-item">
                        <NavLink
                            to={`/${page.url}`}
                            className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}
                            aria-label={page.name}
                        >
                            {splitLabel(page.name).map((line) => (
                                <span key={line} className="navbar-link-line">
                                    {line}{' '}
                                </span>
                            ))}
                        </NavLink>
                    </li>
                ))}
                <li className="navbar-item navbar-language-item">
                    <button
                        type="button"
                        className="language-button"
                        onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
                        aria-label={t('header.language')}
                    >
                        {lang === 'en' ? 'EN' : 'ES'}
                    </button>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;
