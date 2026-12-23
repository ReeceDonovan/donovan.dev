import { Skill } from '@/typings';

import Card from './Card';
import Logo from './Logo';

type Props = {
  skill: Skill;
};

export default function SkillItem({ skill }: Props) {
  return (
    <Card className='flex flex-col items-center gap-2 w-24 md:w-28 px-1 py-3'>
      <Logo image={skill.image} name={skill.title} size={48} />
      <p className='w-full text-center text-xs md:text-sm text-gray-300'>
        {skill.title}
      </p>
    </Card>
  );
}
