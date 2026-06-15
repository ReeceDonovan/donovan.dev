import * as motion from '@/lib/motion';
import { Skill } from '@/typings';

import SkillItem from './SkillItem';

type Props = {
  skills: Skill[];
};

export default function SkillSection({ skills }: Props) {
  const sorted = skills?.sort((a, b) => b.progress - a.progress) ?? [];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className='min-h-[calc(100dvh)] flex relative flex-col text-center items-center justify-center py-24'
      role='region'
      aria-labelledby='skills-heading'
    >
      <div className='absolute top-20 md:top-24 flex flex-col items-center gap-2'>
        <h3
          id='skills-heading'
          className='uppercase tracking-[10px] md:tracking-[20px] text-gray-500 text-xl md:text-2xl pl-3'
        >
          Skills
        </h3>
        <p className='text-gray-600 text-xs tracking-widest uppercase'>
          {sorted.length} technologies
        </p>
      </div>

      <div
        role='list'
        aria-label='Skills list'
        className='flex flex-row flex-wrap justify-center gap-3 md:gap-4 w-full max-w-[calc(100vw-3rem)] md:max-w-[640px] xl:max-w-[960px] mt-4'
      >
        {sorted.map((skill) => (
          <SkillItem key={skill._id} skill={skill} />
        ))}
      </div>

      <p className='mt-8 pb-6 text-gray-700 text-xs uppercase tracking-widest'>
        Sorted by proficiency
      </p>
    </motion.section>
  );
}
