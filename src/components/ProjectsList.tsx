import { useState } from 'react';
import { IoEyeOutline } from 'react-icons/io5';
import { CATEGORIES } from '../constants';
import { PROJECTS } from '../data/projects';
import type { Project } from '../types.d';
import { ProjectModal } from './ProjectModal';

export function ProjectsList({ category }: { category: string }) {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [isClosing, setIsClosing] = useState(false);

    const filteredProjects =
        category === CATEGORIES.ALL ? PROJECTS : PROJECTS.filter((p) => p.category === category);

    const handleOpenModal = (project: Project) => {
        setSelectedProject(project);
        setIsClosing(false);
        document.body.style.overflow = 'hidden';
    };

    const handleCloseModal = () => {
        setIsClosing(true);
        setTimeout(() => {
            setSelectedProject(null);
            setIsClosing(false);
            document.body.style.overflow = '';
        }, 500);
    };

    return (
        <>
            <ul className="project-list">
                {filteredProjects.map((project) => (
                    <li
                        className="project-item active"
                        data-filter-item
                        data-category={project.category}
                        key={project.title}
                    >
                        <div
                            className="project-link"
                            onClick={() => handleOpenModal(project)}
                            onKeyUp={(e) => e.stopPropagation()}
                            onKeyDown={(e) => e.stopPropagation()}
                            role="dialog"
                            aria-modal="true"
                        >
                            <figure className="project-img">
                                <div className="project-item-icon-box">
                                    <IoEyeOutline />
                                </div>
                                <img src={project.img} alt={project.alt} loading="lazy" />
                            </figure>
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-category">
                                {project.category.charAt(0).toUpperCase() +
                                    project.category.slice(1)}
                            </p>
                        </div>
                    </li>
                ))}
            </ul>

            <ProjectModal
                project={selectedProject}
                isClosing={isClosing}
                handleCloseModal={handleCloseModal}
            />
        </>
    );
}
