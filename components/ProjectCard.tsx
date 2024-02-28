import Image from 'next/image';

import * as motion from '@/lib/motion';
import { urlForImage } from '@/sanity/lib/image';
import { Project } from '@/typings';

type Props = {
  project: Project;
};

export default function ProjectCard({ project }: Props) {
  return (
    <article
      aria-label='Project Card'
      className='flex flex-col rounded-lg items-center justify-items-center space-y-7 flex-shrink-0 w-[calc(100vw-5rem)] md:w-[600px] xl:w-[1200px] snap-center bg-[#292929] p-10 hover:opacity-100 opacity-40 cursor-pointer transition-opacity duration-200 overflow-x-hidden overflow-y-scroll scrollbar-thin scrollbar-track-gray-400/20 scrollbar-thumb-primary/50 flex-grow h-full'
    >
      <div className='flex-shrink snap-center flex flex-col space-y-5 items-center p-5 md:p-12 flex-grow'>
        <figure>
          <motion.img
            initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.25 }}
            viewport={{ once: true }}
            className='w-28 h-28 md:w-32 md:h-32 rounded-full xl:w-[200px] xl:h-[200px] object-cover object-center -mb-3 md:mb-0 -mt-5 md:mt-0'
            src={urlForImage(project?.image).url() ?? ''}
            alt={project?.title ? `${project.title} Logo` : 'Project Logo'}
          />
          <figcaption className='sr-only'>{project?.title} Logo</figcaption>
        </figure>

        <div className='space-y-10 px-0 md:px-10 max-w-6xl'>
          <h4 className='text-4xl font-semibold text-center'>
            <a
              href={project?.linkToProject}
              target='_blank'
              rel='noopener noreferrer'
              className='underline decoration-primary/50 hover:text-primary'
            >
              {project?.title}
            </a>
          </h4>

          <div className='flex items-center space-x-2 justify-center'>
            {project?.technologies?.map((tech) => {
              const techLogoUrl = urlForImage(tech?.image).url() ?? '';
              const techLogoAltText = tech?.title
                ? `${tech.title} Logo`
                : 'Technology Logo';

              return (
                <div
                  key={tech._id}
                  className='relative flex flex-col items-center group'
                >
                  <Image
                    key={tech._id}
                    width={40}
                    height={40}
                    className='h-10 w-10 rounded-full'
                    src={techLogoUrl}
                    alt={techLogoAltText}
                  />
                  <span className='absolute bottom-0 mb-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out bg-[#2e2e2e] text-white text-sm px-4 py-2 rounded shadow-lg translate-y-[5rem] translate-x-0.5'>
                    {tech?.title}
                  </span>
                </div>
              );
            })}
          </div>

          <div className='flex flex-col justify-center items-center md:items-start max-w-2xl'>
            <p className='text-base md:text-lg text-center md:text-left'>
              {project?.summary}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
