import { IoClose, IoLogoGithub, IoGlobeOutline } from 'react-icons/io5';
import ZoomInUp from './animation/BackInDown';
import ZoomOutDown from './animation/BackOutDown';
import type { Project } from '../types.d';

interface ProjectModalProps {
    project: Project | null;
    isClosing: boolean;
    handleCloseModal: () => void;
}

export function ProjectModal({ project, isClosing, handleCloseModal }: ProjectModalProps) {
    if (!project) return null;

    const ModalContent = () => (
        <div className="project-modal" onClick={e => e.stopPropagation()}>
            <button className="project-modal-close" onClick={handleCloseModal}>
                <IoClose size={20} />
            </button>

            <div className="project-modal-content">
                <h3 className="project-modal-title">{project.title}</h3>
                <p className="project-modal-text">{project.description}</p>
                <p className="project-modal-state">State: {project.state}</p>
                <p className="project-modal-last-update">Last Update: {project.last_update}</p>

                <div className="project-modal-links">
                    {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-modal-link">
                            <IoLogoGithub size={20} /> GitHub
                        </a>
                    )}
                    {project.projectUrl && (
                        <a href={project.projectUrl} target="_blank" rel="noopener noreferrer" className="project-modal-link">
                            <IoGlobeOutline size={20} /> Live Demo
                        </a>
                    )}
                </div>
            </div>
        </div>
    );

    return (
        <div className="metric-modal-overlay" onClick={handleCloseModal}>
            {isClosing ? (
                <ZoomOutDown>
                    <ModalContent />
                </ZoomOutDown>
            ) : (
                <ZoomInUp>
                    <ModalContent />
                </ZoomInUp>
            )}
        </div>
    );
}
