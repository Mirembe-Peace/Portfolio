import { projects } from '../data/projects.ts';
import ProjectCard from './ProjectCard.tsx';

function ProjectsPanel() {
  return (
    <>
      <h2 className="section-title" id="projects-title">Projects</h2>
      <div className="project-grid">
        {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
    </>
  );
}

export default ProjectsPanel;
