import FadeInUpOnScroll from '../components/animation/FadeInUpOnScroll';
import SlideInRightOnScroll from '../components/animation/SlideInRightOnScroll';

import { ABOUTME_EN, ABOUTME_ES } from '../data/aboutme';
import { useLanguage } from '../i18n';

/** Presentación personal de la página About. */
export function Description() {
    const { lang, t } = useLanguage();
    const aboutme = lang === 'en' ? ABOUTME_EN : ABOUTME_ES;
    return (
        <>
            <header>
                <SlideInRightOnScroll>
                    <h2 className="h2 article-title">{t('about.title')}</h2>
                </SlideInRightOnScroll>
            </header>

            <section className="about-text">
                {aboutme.map((text) => (
                    <FadeInUpOnScroll key={text}>
                        <p key={text}>{text}</p>
                    </FadeInUpOnScroll>
                ))}
            </section>
        </>
    );
}
