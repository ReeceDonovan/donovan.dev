import Image from 'next/image';

import { urlForImage } from '@/sanity/lib/image';
import { Skill } from '@/typings';

type Props = {
  skill: Skill;
};

export default function SkillItem({ skill }: Props) {
  const skillLogoAltText = skill?.title ? `${skill.title} Logo` : 'Logo';
  const skillLogoUrl = urlForImage(skill?.image)
    .size(128, 128)
    .fit('min')
    .pad(6)
    .url();

  return (
    <div
      role='listitem'
      className='group relative flex flex-col items-center gap-2 p-3 rounded-xl bg-[#292929] border border-white/5 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 cursor-default w-[84px] md:w-[96px] xl:w-[108px]'
    >
      <figure className='relative flex-shrink-0'>
        <Image
          src={skillLogoUrl}
          alt={skillLogoAltText}
          width={128}
          height={128}
          className='w-10 h-10 md:w-12 md:h-12 object-contain rounded-lg group-hover:scale-110 transition-transform duration-300 ease-out'
        />
        <figcaption className='sr-only'>{skill?.title}</figcaption>
      </figure>

      <p className='text-[10px] md:text-xs text-gray-400 group-hover:text-gray-200 text-center leading-tight transition-colors duration-300 font-medium truncate w-full px-0.5'>
        {skill?.title}
      </p>

      <div
        className='w-full h-0.5 rounded-full bg-white/10 overflow-hidden'
        role='progressbar'
        aria-valuenow={skill?.progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${skill?.title} proficiency: ${skill?.progress}%`}
      >
        <div
          className='h-full rounded-full bg-gradient-to-r from-primary/60 to-primary transition-all duration-700 ease-out'
          style={{ width: `${skill?.progress ?? 0}%` }}
        />
      </div>
    </div>
  );
}
