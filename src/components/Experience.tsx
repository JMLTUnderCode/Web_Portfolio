import { IoBriefcaseOutline } from 'react-icons/io5';
import FadeInUpOnScroll from '../components/animation/FadeInUpOnScroll';
import SlideInRightOnScroll from '../components/animation/SlideInRightOnScroll';

import { EXPERIENCES } from '../data/experiences';
import { useLanguage } from '../i18n';

/** Sección de experiencia laboral del currículum. */
export function Experience() {
    const { lang, t } = useLanguage();
    return (
        <section className="timeline">
            <div className="title-wrapper">
                <div className="icon-box">
                    <IoBriefcaseOutline />
                </div>
                <SlideInRightOnScroll>
                    <h3 className="h3">{t('resume.experience')}</h3>
                </SlideInRightOnScroll>
            </div>

            <ol className="timeline-list">
                {EXPERIENCES.map((item) => {
                    const name = lang === 'en' ? (item.nameEn ?? item.name) : item.name;
                    const start = lang === 'en' ? (item.startEn ?? item.start) : item.start;
                    const end = lang === 'en' ? (item.endEn ?? item.end) : item.end;
                    const description =
                        lang === 'en' ? (item.descriptionEn ?? item.description) : item.description;
                    return (
                        <FadeInUpOnScroll key={item.name}>
                            <li className="timeline-item">
                                <h4 className="h4 timeline-item-title">{name}</h4>
                                <span>
                                    {start} — {end}
                                </span>
                                <p className="timeline-text">{description}</p>
                            </li>
                        </FadeInUpOnScroll>
                    );
                })}
            </ol>
        </section>
    );
}
