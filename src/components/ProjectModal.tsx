import { IoClose, IoGlobeOutline, IoLogoGithub } from 'react-icons/io5';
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

function ProjectModalContent({ project, handleCloseModal }: ProjectModalContentProps) {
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
                <h3 className="project-modal-title">{project.title}</h3>
                <p className="project-modal-text">{project.description}</p>
                <p className="project-modal-state">Estado: {project.state}</p>
                <p className="project-modal-last-update">
                    Última actualización: {formatLongDate(project.last_update)}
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
                            <IoGlobeOutline size={20} /> Demo en vivo
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}

export function ProjectModal({ project, isClosing, handleCloseModal }: ProjectModalProps) {
    if (!project) return null;

    return (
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
        </div>
    );
}
