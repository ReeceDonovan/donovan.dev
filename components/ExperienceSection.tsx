import { Experience } from '@/typings';

import ExperienceCard from './ExperienceCard';
import Section from './Section';

type Props = {
  experiences: Experience[];
};

export default function ExperienceSection({ experiences }: Props) {
  return (
    <Section id='experience' title='Experience'>
      <ol className='w-full max-w-4xl space-y-3'>
        {experiences?.map((experience) => (
          <ExperienceCard key={experience._id} experience={experience} />
        ))}
      </ol>
    </Section>
  );
}
