import * as motion from '@/lib/motion';
import { Project } from '@/typings';
import React from 'react';
import ProjectCard from './ProjectCard';

type Props = {
  projects: Project[];
};

export default function ProjectSection({ projects }: Props) {
  if (!projects || projects.length === 0)
    return (
      <div
        role='contentinfo'
        aria-label='No projects'
        className='h-[calc(100dvh)] relative flex overflow-hidden flex-col text-left md:flex-row max-w-full justify-evenly mx-auto items-center z-0'
      >
        <h3 className='absolute top-20 md:top-24 uppercase tracking-[10px] md:tracking-[20px] text-gray-500 text-xl md:text-2xl'>
          Projects
        </h3>
        <h4 className='text-4xl font-semibold text-center'>
          <span className='underline decoration-primary/50 text-coolGray-400'>
            No projects to display
          </span>
        </h4>
      </div>
    );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className='h-[calc(100dvh)] relative flex overflow-hidden flex-col text-left md:flex-row max-w-full justify-evenly mx-auto items-center z-0'
    >
      <h3 className='absolute top-20 md:top-24 uppercase tracking-[10px] md:tracking-[20px] text-gray-500 text-xl md:text-2xl pl-3'>
        <span className='sr-only'>Section Title:</span>
        Projects
      </h3>

      <div
        className='w-full max-w-fit flex gap-5 overflow-x-scroll p-5 pt-20 md:px-10 md:pt-28 md:pb-10 snap-x snap-mandatory scrollbar-thin scrollbar-track-gray-400/20 scrollbar-thumb-primary/50 h-[calc(100dvh-7rem)]'
        tabIndex={0}
        aria-label='List of projects'
      >
        {projects?.map((project) => (
          <ProjectCard key={project._id} project={project} />
        ))}
      </div>
    </motion.div>
  );
}
