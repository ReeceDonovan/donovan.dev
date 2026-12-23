import Image from 'next/image';

import * as motion from '@/lib/motion';
import { urlForImage } from '@/sanity/lib/image';
import { Project } from '@/typings';

type Props = {
  project: Project;
};

export default function ProjectCard({ project }: Props) {
  const imageUrl = urlForImage(project?.image).width(400).height(300).fit('crop').url() ?? '';

  return (
    <article
      aria-label='Project Card'
      className='flex flex-col rounded-xl flex-shrink-0 w-[calc(100vw-5rem)] md:w-[580px] xl:w-[700px] snap-center bg-[#292929] border border-white/5 hover:border-primary/30 cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 overflow-hidden h-full'
    >
      <figure className='relative w-full h-44 md:h-56 flex-shrink-0 overflow-hidden bg-[#1e1e1e]'>
        <motion.img
          initial={{ scale: 1.05, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          viewport={{ once: true }}
          className='w-full h-full object-cover object-center'
          src={imageUrl}
          alt={project?.title ? `${project.title} preview` : 'Project preview'}
        />
        <figcaption className='sr-only'>{project?.title} preview image</figcaption>
      </figure>

      <div className='flex flex-col flex-grow p-6 md:p-8 overflow-y-auto scrollbar-thin scrollbar-track-gray-400/20 scrollbar-thumb-primary/50'>
        <h4 className='text-2xl md:text-3xl font-semibold tracking-tight mb-3'>
          <a
            href={project?.linkToProject}
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-primary transition-colors duration-200'
          >
            {project?.title}
          </a>
        </h4>

        <div className='flex flex-wrap gap-2 mb-4'>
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
                  width={40}
                  height={40}
                  className='h-9 w-9 rounded-full object-cover bg-white/5 ring-1 ring-white/10 p-0.5'
                  src={techLogoUrl}
                  alt={techLogoAltText}
                />
                <span className='pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[#1a1a1a] border border-white/10 text-white text-xs px-2.5 py-1 rounded-md shadow-xl whitespace-nowrap z-10'>
                  {tech?.title}
                </span>
              </div>
            );
          })}
        </div>

        <p className='text-sm md:text-base text-gray-300 leading-relaxed flex-grow'>
          {project?.summary}
        </p>
      </div>
    </article>
  );
}
