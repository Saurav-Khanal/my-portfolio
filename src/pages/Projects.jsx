import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 px-6 max-w-6xl mx-auto">
      <SectionHeading eyebrow="Projects" title="Things I've built" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={(i % 2) * 0.06}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}