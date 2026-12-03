import { SOCIALS } from '../data/socials';
import { useLanguage } from '../i18n';

/** Enlaces a los perfiles sociales del autor. */
export function SocialMenu() {
    const { lang } = useLanguage();
    return (
        <ul className="social-list">
            {SOCIALS.map((social) => {
                const title = lang === 'en' ? (social.titleEn ?? social.title) : social.title;
                return (
                    <li className="social-item" key={social.title}>
                        <a
                            href={social.href}
                            className="social-link"
                            target="_blank"
                            rel="noopener noreferrer"
                            title={title}
                        >
                            {social.icon}
                        </a>
                    </li>
                );
            })}
        </ul>
    );
}
