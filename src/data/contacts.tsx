import {
    IoCalendarOutline,
    IoLocationOutline,
    IoMailOutline,
    IoPhonePortraitOutline,
} from 'react-icons/io5';

/** Datos de contacto bilingües mostrados en la barra lateral. */
export const CONTACTS = [
    {
        icon: <IoMailOutline />,
        title: 'Correo',
        titleEn: 'Email',
        value: (
            <a href="mailto:juniormiguel08062@gmail.com" className="contact-link">
                juniormiguel08062@gmail.com
            </a>
        ),
        valueEn: (
            <a href="mailto:juniormiguel08062@gmail.com" className="contact-link">
                juniormiguel08062@gmail.com
            </a>
        ),
    },
    {
        icon: <IoPhonePortraitOutline />,
        title: 'Teléfono',
        titleEn: 'Phone',
        value: (
            <a href="tel:+584120247180" className="contact-link">
                +58 (412) 024-7180
            </a>
        ),
        valueEn: (
            <a href="tel:+584120247180" className="contact-link">
                +58 (412) 024-7180
            </a>
        ),
    },
    {
        icon: <IoCalendarOutline />,
        title: 'Cumpleaños',
        titleEn: 'Birthday',
        value: <time dateTime="1999-06-08">08 de junio de 1999</time>,
        valueEn: <time dateTime="1999-06-08">June 08, 1999</time>,
    },
    {
        icon: <IoLocationOutline />,
        title: 'Ubicación',
        titleEn: 'Location',
        value: <address>Caracas, Miranda, Venezuela</address>,
        valueEn: <address>Caracas, Miranda, Venezuela</address>,
    },
];
