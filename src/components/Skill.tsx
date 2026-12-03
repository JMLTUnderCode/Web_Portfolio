import { IoSparklesOutline } from 'react-icons/io5';
import FadeInUpOnScroll from '../components/animation/FadeInUpOnScroll';
import SlideInRightOnScroll from '../components/animation/SlideInRightOnScroll';

import { SKILLS_BY_LEVEL } from '../data/skills';
import { useLanguage } from '../i18n';

const LEVEL_LABELS: Record<string, { en: string; es: string }> = {
    Alto: { en: 'High', es: 'Alto' },
    Intermedio: { en: 'Intermediate', es: 'Intermedio' },
    Bajo: { en: 'Low', es: 'Bajo' },
};

/** Habilidades agrupadas y ordenadas por nivel. */
export function Skills() {
    const { lang, t } = useLanguage();
    const levelLabel = (level: string) =>
        lang === 'en' ? (LEVEL_LABELS[level]?.en ?? level) : (LEVEL_LABELS[level]?.es ?? level);

    return (
        <section className="timeline">
            <div className="title-wrapper">
                <div className="icon-box">
                    <IoSparklesOutline />
                </div>
                <SlideInRightOnScroll>
                    <h3 className="h3">{t('resume.skills')}</h3>
                </SlideInRightOnScroll>
            </div>

            <ol className="timeline-list">
                <section className="skill">
                    {SKILLS_BY_LEVEL.map((group) => {
                        const category =
                            lang === 'en' ? (group.categoryEn ?? group.category) : group.category;
                        return (
                            <div key={group.category}>
                                <li className="timeline-item">
                                    <h4 className="h4 timeline-item-title">{category}</h4>
                                    <ul className="skills-list content-card">
                                        {group.skills.map((skill) => (
                                            <FadeInUpOnScroll key={skill.name}>
                                                <li className="skills-card">
                                                    <div className="skills-card-logo">
                                                        <img
                                                            src={skill.logo}
                                                            alt={`${skill.name} logo`}
                                                            width={64}
                                                            height={64}
                                                        />
                                                    </div>
                                                    <div className="skills-card-info">
                                                        <h5 className="skills-card-title">
                                                            {skill.name}
                                                        </h5>
                                                        <div className="skills-card-level">
                                                            <span className="skills-card-level-label">
                                                                {lang === 'en'
                                                                    ? 'Level:'
                                                                    : 'Nivel:'}
                                                            </span>
                                                            <span
                                                                className={`skills-card-level-tag ${skill.tagClass}`}
                                                            >
                                                                {levelLabel(skill.level)}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </li>
                                            </FadeInUpOnScroll>
                                        ))}
                                    </ul>
                                </li>
                            </div>
                        );
                    })}
                </section>
            </ol>
        </section>
    );
}
