import type React from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../i18n';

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
                        >
                            {page.name}
                        </NavLink>
                    </li>
                ))}
            </ul>
            <button
                type="button"
                className="language-button"
                onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
                aria-label={t('header.language')}
            >
                {lang === 'en' ? 'EN' : 'ES'}
            </button>
        </nav>
    );
};

export default Navbar;
