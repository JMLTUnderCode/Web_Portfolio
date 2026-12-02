import React from 'react';
import { IoChevronDown } from 'react-icons/io5';
import { ContactMenu } from './ContactMenu';
import { SocialMenu } from './SocialMenu';

const Avatar3D = React.lazy(() => import('./animation/Avatar3D'));

const AvatarSkeleton = () => (
    <div className="avatar-skeleton">
        <div className="avatar-box-bg animate" />
    </div>
);

const Header: React.FC = () => {
    const sidebarRef = React.useRef<HTMLElement>(null);

    const handleSidebarToggle = () => {
        if (sidebarRef.current) {
            sidebarRef.current.classList.toggle('active');
        }
    };

    return (
        <aside className="sidebar" data-sidebar ref={sidebarRef}>
            <div className="sidebar-info">
                <figure className="avatar-box">
                    <React.Suspense fallback={<AvatarSkeleton />}>
                        <Avatar3D />
                    </React.Suspense>
                </figure>
                <div className="info-content">
                    <h1 className="name" title="Junior M. Lara T.">
                        Junior M. Lara T.
                    </h1>
                    <p className="title">Desarrollador de software | Automatizaciones</p>
                </div>
                <button
                    className="info_more-btn"
                    data-sidebar-btn
                    onClick={handleSidebarToggle}
                    type="button"
                >
                    <span>Mostrar contactos</span>
                    <IoChevronDown />
                </button>
            </div>
            <div className="sidebar-info_more">
                <div className="separator"></div>
                <SocialMenu />
                <ContactMenu />
            </div>
        </aside>
    );
};

export default Header;
