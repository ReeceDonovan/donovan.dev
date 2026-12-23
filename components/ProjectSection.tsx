import { Project } from '@/typings';

import ProjectCard from './ProjectCard';
import Section from './Section';

type Props = {
  projects: Project[];
};

export default function ProjectSection({ projects }: Props) {
  return (
    <Section id='projects' title='Projects'>
      {projects?.length ? (
        <ul className='grid gap-5 grid-cols-1 lg:grid-cols-2 w-full max-w-3xl lg:max-w-6xl'>
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </ul>
      ) : (
        <p className='text-2xl md:text-4xl font-semibold text-center underline decoration-primary/50'>
          No projects to display
        </p>
      )}
    </Section>
  );
}
