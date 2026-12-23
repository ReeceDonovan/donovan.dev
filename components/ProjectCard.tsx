import { Project } from '@/typings';

import Card from './Card';
import Logo from './Logo';
import TechStack from './TechStack';

type Props = {
  project: Project;
};

export default function ProjectCard({ project }: Props) {
  return (
    <Card className='p-5 md:p-6 space-y-4'>
      <div className='flex items-center gap-4 md:gap-5'>
        <Logo image={project.image} name={project.title} size={88} />

        <div className='min-w-0 space-y-2'>
          <h3 className='text-xl md:text-2xl font-semibold tracking-tight'>
            <a
              href={project.linkToProject}
              target='_blank'
              rel='noopener noreferrer'
              className='underline decoration-primary/50 hover:text-primary'
            >
              {project.title}
            </a>
          </h3>

          <TechStack technologies={project.technologies} />
        </div>
      </div>

      <p className='text-sm md:text-base text-gray-300 leading-relaxed'>
        {project.summary}
      </p>
    </Card>
  );
}
