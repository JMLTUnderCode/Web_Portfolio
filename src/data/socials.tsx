import { IoLogoFacebook, IoLogoGithub, IoLogoInstagram, IoLogoLinkedin } from 'react-icons/io5';
import CodeforcesIcon from '../assets/CordeforcesIcon';

/** Enlaces y etiquetas bilingües de los perfiles sociales. */
export const SOCIALS = [
    {
        href: 'https://github.com/JMLTUnderCode',
        icon: <IoLogoGithub />,
        title: 'Perfil de GitHub',
        titleEn: 'GitHub Profile',
    },
    {
        href: 'https://codeforces.com/profile/JMLTUnderCode',
        icon: <CodeforcesIcon width={24} />,
        title: 'Perfil de Codeforces',
        titleEn: 'Codeforces Profile',
    },
    {
        href: 'https://www.linkedin.com/in/jmltundercode',
        icon: <IoLogoLinkedin />,
        title: 'Perfil de LinkedIn',
        titleEn: 'LinkedIn Profile',
    },
    {
        href: 'https://www.facebook.com/juniormiguel.lara',
        icon: <IoLogoFacebook />,
        title: 'Perfil de Facebook',
        titleEn: 'Facebook Profile',
    },
    {
        href: 'https://www.instagram.com/juniormlts',
        icon: <IoLogoInstagram />,
        title: 'Perfil de Instagram',
        titleEn: 'Instagram Profile',
    },
];
