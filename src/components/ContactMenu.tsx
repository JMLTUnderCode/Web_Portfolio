import { CONTACTS } from '../data/contacts';
import { useLanguage } from '../i18n';

/** Lista los datos de contacto en el idioma activo. */
export function ContactMenu() {
    const { lang } = useLanguage();
    return (
        <ul className="contacts-list">
            {CONTACTS.map((contact) => {
                const title = lang === 'en' ? (contact.titleEn ?? contact.title) : contact.title;
                const value = lang === 'en' ? (contact.valueEn ?? contact.value) : contact.value;
                return (
                    <li className="contact-item" key={contact.title}>
                        <div className="icon-box">{contact.icon}</div>
                        <div className="contact-info">
                            <p className="contact-title">{title}</p>
                            {value}
                        </div>
                    </li>
                );
            })}
        </ul>
    );
}
