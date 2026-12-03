import { createPortal } from 'react-dom';
import { IoClose, IoGlobeOutline, IoLogoGithub } from 'react-icons/io5';
import { useLanguage } from '../i18n';
import type { Project } from '../types.d';
import { formatLongDate } from '../utils/date';
import ZoomInUp from './animation/BackInDown';
import ZoomOutDown from './animation/BackOutDown';

interface ProjectModalProps {
    project: Project | null;
    isClosing: boolean;
    handleCloseModal: () => void;
}

interface ProjectModalContentProps {
    project: Project;
    handleCloseModal: () => void;
}

/** Contenido detallado de un proyecto dentro del modal. */
function ProjectModalContent({ project, handleCloseModal }: ProjectModalContentProps) {
    const { lang } = useLanguage();
    const title = lang === 'en' ? (project.titleEn ?? project.title) : project.title;
    const description =
        lang === 'en' ? (project.descriptionEn ?? project.description) : project.description;
    const state = lang === 'en' ? (project.stateEn ?? project.state) : project.state;
    return (
        <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            onKeyUp={(e) => e.stopPropagation}
            onKeyDown={(e) => e.stopPropagation}
            onClick={(e) => e.stopPropagation()}
        >
            <button type="button" className="project-modal-close" onClick={handleCloseModal}>
                <IoClose size={20} />
            </button>

            <div className="project-modal-content">
                <h3 className="project-modal-title">{title}</h3>
                <p className="project-modal-text">{description}</p>
                <p className="project-modal-state">
                    {lang === 'en' ? 'Status' : 'Estado'}: {state}
                </p>
                <p className="project-modal-last-update">
                    {lang === 'en' ? 'Last update' : 'Última actualización'}:{' '}
                    {formatLongDate(project.last_update, lang)}
                </p>

                <div className="project-modal-links">
                    {project.githubUrl && (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-modal-link"
                        >
                            <IoLogoGithub size={20} /> GitHub
                        </a>
                    )}
                    {project.projectUrl && (
                        <a
                            href={project.projectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-modal-link"
                        >
                            <IoGlobeOutline size={20} />{' '}
                            {lang === 'en' ? 'Live demo' : 'Demo en vivo'}
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}

/** Modal de detalle de proyecto con animaciones de apertura y cierre. */
export function ProjectModal({ project, isClosing, handleCloseModal }: ProjectModalProps) {
    if (!project) return null;

    // El portal saca la modal del contexto de apilamiento de `article` para que
    // quede por encima del navbar, que también usa z-index.
    return createPortal(
        <div
            className="metric-modal-overlay"
            onClick={handleCloseModal}
            onKeyUp={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
        >
            {isClosing ? (
                <ZoomOutDown>
                    <ProjectModalContent project={project} handleCloseModal={handleCloseModal} />
                </ZoomOutDown>
            ) : (
                <ZoomInUp>
                    <ProjectModalContent project={project} handleCloseModal={handleCloseModal} />
                </ZoomInUp>
            )}
        </div>,
        document.body
    );
}
