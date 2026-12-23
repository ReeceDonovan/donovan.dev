import { PageInfo } from '@/typings';
import { EnvelopeIcon, MapPinIcon } from '@heroicons/react/24/solid';

import ContactForm from './ContactForm';
import Section from './Section';

type Props = {
  info: PageInfo;
};

export default function ContactSection({ info }: Props) {
  return (
    <Section id='contact' title='Contact'>
      <div className='grid lg:grid-cols-2 items-center gap-9 lg:gap-16 w-full max-w-xl lg:max-w-6xl'>
        <div className='space-y-9 text-center lg:text-left'>
          <h3 className='text-xl md:text-4xl font-semibold'>
            I&apos;m always up for a chat, whether it be about a new project or
            just to say hi.
            <br />
            <span className='underline decoration-primary/50'>Lets Talk.</span>
          </h3>

          <div className='space-y-4'>
            <div className='flex items-center space-x-5 justify-center lg:justify-start'>
              <EnvelopeIcon className='text-primary h-7 w-7 animate-pulse flex-initial' />
              <p className='text-base md:text-2xl'>{info?.email}</p>
            </div>

            <div className='flex items-center space-x-5 justify-center lg:justify-start'>
              <MapPinIcon className='text-primary h-7 w-7 animate-pulse flex-initial' />
              <p className='text-base md:text-2xl'>{info?.address}</p>
            </div>
          </div>
        </div>

        <ContactForm contactEmail={info?.email} />
      </div>
    </Section>
  );
}
