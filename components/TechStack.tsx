import { Skill } from '@/typings';

import Logo from './Logo';

type Props = {
  technologies: Skill[] | null;
};

export default function TechStack({ technologies }: Props) {
  if (!technologies?.length) return null;

  return (
    <ul aria-label='Technologies' className='flex flex-wrap gap-2'>
      {technologies.map((tech) => (
        <li key={tech._id} className='relative group'>
          <Logo
            image={tech.image}
            name={tech.title}
            size={32}
            className='rounded-full bg-white/5 ring-1 ring-white/10 p-1'
          />
          <span
            aria-hidden='true'
            className='pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[#1a1a1a] border border-white/10 text-white text-xs px-2.5 py-1 rounded-md shadow-xl whitespace-nowrap z-10'
          >
            {tech.title}
          </span>
        </li>
      ))}
    </ul>
  );
}
