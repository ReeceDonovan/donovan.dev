import Link from 'next/link';
import { SocialIcon } from 'react-social-icons';

import * as motion from '@/lib/motion';
import { Social } from '@/typings';

type Props = {
  socials: Social[];
};

export default function Header({ socials }: Props) {
  return (
    <header
      role='banner'
      className='sticky top-0 p-5 flex items-start justify-between max-w-7xl mx-auto z-20 xl:items-center pointer-events-none bg-gradient-to-b from-[rgb(var(--background-rgb))] from-60% to-transparent'
    >
      <motion.div
        initial={{ x: -500, opacity: 0, scale: 0.5 }}
        animate={{ x: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 1.25 }}
        className='flex flex-row items-center pointer-events-auto'
      >
        {/* Social Icons */}
        {socials?.map((social) => (
          <SocialIcon
            key={social._id}
            url={social.url}
            fgColor='gray'
            bgColor='transparent'
            aria-label={`Follow me on ${social.title}`}
            tabIndex={0}
          />
        ))}
      </motion.div>

      <motion.div
        initial={{ x: 500, opacity: 0, scale: 0.5 }}
        animate={{ x: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 1.25 }}
        className='flex flex-row items-center text-gray-300 cursor-default pointer-events-auto'
      >
        {/* Gallery Icon */}
        <SocialIcon
          className='cursor-pointer'
          network='vsco'
          fgColor='gray'
          bgColor='transparent'
          url='/gallery'
          aria-label='View my gallery'
          tabIndex={0}
        />
        <Link href='/gallery' tabIndex={0} aria-label='View my gallery'>
          <p className='uppercase hidden md:inline-flex text-sm text-gray-400'>
            Gallery
          </p>
        </Link>

        {/* Contact Icon */}
        <SocialIcon
          className='cursor-pointer'
          network='email'
          fgColor='gray'
          bgColor='transparent'
          url='#contact'
          aria-label='Contact me via email'
          tabIndex={0}
        />
        <a href='#contact' tabIndex={0} aria-label='Contact Me'>
          <p className='uppercase hidden md:inline-flex text-sm text-gray-400'>
            Contact Me
          </p>
        </a>
      </motion.div>
    </header>
  );
}
