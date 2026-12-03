import FadeInUpOnScroll from '../components/animation/FadeInUpOnScroll';
import SlideInRightOnScroll from '../components/animation/SlideInRightOnScroll';

import { SERVICES } from '../data/services';
import { useLanguage } from '../i18n';

/** Tarjetas de servicios profesionales de la página About. */
export function Services() {
    const { lang, t } = useLanguage();
    return (
        <section className="service">
            <SlideInRightOnScroll>
                <h3 className="h3 service-title">{t('about.services')}</h3>
            </SlideInRightOnScroll>
            <ul className="service-list">
                {SERVICES.map((service) => {
                    const title =
                        lang === 'en' ? (service.titleEn ?? service.title) : service.title;
                    const text = lang === 'en' ? (service.textEn ?? service.text) : service.text;
                    const alt = lang === 'en' ? (service.altEn ?? service.alt) : service.alt;
                    return (
                        <FadeInUpOnScroll key={service.title}>
                            <li className="service-item">
                                <div className="service-icon-box">
                                    <img src={service.icon} alt={alt} />
                                </div>
                                <div className="service-content-box">
                                    <h4 className="h4 service-item-title">{title}</h4>
                                    <p className="service-item-text">{text}</p>
                                </div>
                            </li>
                        </FadeInUpOnScroll>
                    );
                })}
            </ul>
        </section>
    );
}
