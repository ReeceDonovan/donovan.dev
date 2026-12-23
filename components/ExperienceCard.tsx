import Image from 'next/image';

import * as motion from '@/lib/motion';
import { urlForImage } from '@/sanity/lib/image';
import { Experience } from '@/typings';

type Props = {
  experience: Experience;
};

export default function ExperienceCard({ experience }: Props) {
  return (
    <article
      aria-label='Experience Card'
      className='flex flex-col rounded-xl items-center flex-shrink-0 w-[calc(100vw-5rem)] md:w-[600px] xl:w-[900px] snap-center bg-[#292929] border border-white/5 hover:border-primary/30 p-8 md:p-10 cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-track-gray-400/20 scrollbar-thumb-primary/50 h-full'
    >
      <figure className='mb-6 flex-shrink-0'>
        <motion.img
          initial={{ y: -60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          viewport={{ once: true }}
          className='w-20 h-20 md:w-28 md:h-28 xl:w-32 xl:h-32 rounded-full object-cover object-center ring-2 ring-white/10'
          src={urlForImage(experience?.companyImage).url() ?? ''}
          alt={
            experience?.company
              ? `${experience.company} Company Logo`
              : 'Company Logo'
          }
        />
        <figcaption className='sr-only'>{experience?.company} Logo</figcaption>
      </figure>

      <div className='px-0 md:px-10 text-center md:text-left w-full'>
        <h4 className='text-xl md:text-3xl font-semibold tracking-tight'>
          {experience?.jobTitle}
        </h4>
        <p className='text-primary font-medium text-base md:text-xl mt-1'>
          <a
            href={experience?.linkToCompany}
            target='_blank'
            rel='noopener noreferrer'
            className='hover:underline decoration-primary/50'
          >
            {experience?.company}
          </a>
        </p>

        <p className='mt-2 mb-4 text-gray-400 text-sm uppercase tracking-widest'>
          <time dateTime={experience?.dateStarted}>
            {new Date(experience?.dateStarted).toLocaleDateString('en-IE', {
              month: 'short',
              year: 'numeric',
            })}
          </time>
          {' — '}
          {experience.isCurrentPosition ? (
            <span className='text-primary/80'>Present</span>
          ) : (
            <time dateTime={experience?.dateEnded}>
              {new Date(experience?.dateEnded).toLocaleDateString('en-IE', {
                month: 'short',
                year: 'numeric',
              })}
            </time>
          )}
        </p>

        <div className='flex flex-wrap justify-center md:justify-start gap-2 mb-5'>
          {experience?.technologies?.map((tech) => (
            <div
              key={tech._id}
              className='relative flex flex-col items-center group'
            >
              <Image
                width={44}
                height={44}
                className='h-9 w-9 md:h-11 md:w-11 rounded-full object-cover bg-white/5 ring-1 ring-white/10 p-0.5'
                src={urlForImage(tech?.image).size(128, 128).fit('min').url() ?? ''}
                alt={tech?.title ? `${tech.title} Logo` : 'Technology Logo'}
              />
              <span className='pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[#1a1a1a] border border-white/10 text-white text-xs px-2.5 py-1 rounded-md shadow-xl whitespace-nowrap z-10'>
                {tech?.title}
              </span>
            </div>
          ))}
        </div>

        <ul className='list-disc space-y-2 md:space-y-3 ml-5 text-sm md:text-base text-gray-300 text-left'>
          {experience?.points?.map((point, idx) => (
            <li key={idx} className='leading-relaxed'>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
