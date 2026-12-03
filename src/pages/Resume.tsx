import { useLocation } from 'react-router-dom';
import SlideInRightOnScroll from '../components/animation/SlideInRightOnScroll';
import { Education } from '../components/Education';
import { Experience } from '../components/Experience';
import { Skills } from '../components/Skill';
import { useLanguage } from '../i18n';

/** Página de currículum con educación, experiencia y habilidades. */
export function Resume() {
    const location = useLocation();
    const { t } = useLanguage();
    const isActive = location.pathname === '/resume';
    return (
        <article className={`pages resume${isActive ? ' active' : ''}`} data-page="resume">
            <header>
                <SlideInRightOnScroll>
                    <h2 className="h2 article-title">{t('resume.title')}</h2>
                </SlideInRightOnScroll>
            </header>
            <Education />
            <Experience />
            <Skills />
        </article>
    );
}
