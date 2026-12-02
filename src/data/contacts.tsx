import {
    IoCalendarOutline,
    IoLocationOutline,
    IoMailOutline,
    IoPhonePortraitOutline,
} from 'react-icons/io5';

export const CONTACTS = [
    {
        icon: <IoMailOutline />,
        title: 'Correo',
        value: (
            <a href="mailto:juniormiguel08062@gmail.com" className="contact-link">
                juniormiguel08062@gmail.com
            </a>
        ),
    },
    {
        icon: <IoPhonePortraitOutline />,
        title: 'Teléfono',
        value: (
            <a href="tel:+584120247180" className="contact-link">
                +58 (412) 024-7180
            </a>
        ),
    },
    {
        icon: <IoCalendarOutline />,
        title: 'Cumpleaños',
        value: <time dateTime="1999-06-08">08 de junio de 1999</time>,
    },
    {
        icon: <IoLocationOutline />,
        title: 'Ubicación',
        value: <address>Caracas, Miranda, Venezuela</address>,
    },
];
