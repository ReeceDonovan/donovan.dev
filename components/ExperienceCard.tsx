import { Experience } from '@/typings';

import Card from './Card';
import Logo from './Logo';
import TechStack from './TechStack';

type Props = {
  experience: Experience;
};

const formatMonth = (date?: string) =>
  date &&
  new Date(date).toLocaleDateString('en-IE', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

export default function ExperienceCard({ experience }: Props) {
  const { dateStarted, dateEnded, isCurrentPosition, points } = experience;

  return (
    <Card className='flex gap-4 md:gap-5 p-4'>
      <Logo
        image={experience.companyImage}
        name={experience.company}
        size={64}
        className='rounded-xl'
      />

      <div className='min-w-0 flex-1 space-y-3'>
        <div className='grid grid-cols-1 gap-x-6 gap-y-1 lg:grid-flow-col lg:grid-rows-2 lg:grid-cols-[minmax(50%,1fr)_auto] items-center'>
          <h3 className='text-lg md:text-2xl font-semibold tracking-tight'>
            {experience.jobTitle}
          </h3>

          <a
            href={experience.linkToCompany}
            target='_blank'
            rel='noopener noreferrer'
            className='w-fit md:text-lg underline decoration-primary/50 hover:text-primary'
          >
            {experience.company}
          </a>

          <p className='lg:justify-self-end text-gray-400 text-xs md:text-sm uppercase tracking-widest'>
            <time dateTime={dateStarted}>{formatMonth(dateStarted)}</time>
            {' – '}
            {isCurrentPosition ? (
              <span className='rounded bg-primary px-1.5 py-px font-semibold text-black'>
                Present
              </span>
            ) : (
              <time dateTime={dateEnded}>{formatMonth(dateEnded)}</time>
            )}
          </p>

          <div className='pt-1 lg:pt-0 lg:justify-self-end'>
            <TechStack technologies={experience.technologies} />
          </div>
        </div>

        {!!points?.length && (
          <ul className='list-disc space-y-1 ml-5 text-sm md:text-base text-gray-300'>
            {points.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
}
