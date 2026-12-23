import { Skill } from '@/typings';

import Section from './Section';
import SkillItem from './SkillItem';

type Props = {
  skills: Skill[];
};

export default function SkillSection({ skills }: Props) {
  return (
    <Section id='skills' title='Skills'>
      <ol className='flex flex-wrap justify-center gap-3 md:gap-4 max-w-4xl'>
        {skills?.map((skill) => (
          <SkillItem key={skill._id} skill={skill} />
        ))}
      </ol>

      <p className='mt-8 text-gray-400 text-xs uppercase tracking-widest'>
        Sorted by proficiency
      </p>
    </Section>
  );
}
