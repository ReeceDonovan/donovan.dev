import * as motion from '@/lib/motion';
import { urlForImage } from '@/sanity/lib/image';
import { PageInfo } from '@/typings';

import Section from './Section';

type Props = {
  info: PageInfo;
};

export default function AboutSection({ info }: Props) {
  return (
    <Section id='about' title='About'>
      <div className='flex flex-col md:flex-row items-center gap-6 md:gap-10 text-center md:text-left'>
        {info?.profilePicture?.asset && (
          <motion.img
            initial={{ x: -200, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.25 }}
            viewport={{ once: true }}
            src={urlForImage(info.profilePicture).url()}
            alt={info.name ? `${info.name}'s Headshot` : 'Headshot'}
            className='flex-shrink-0 w-32 h-32 rounded-full object-cover md:rounded-lg md:w-64 md:h-96 xl:w-[500px] xl:h-[600px] md:max-h-[calc(100dvh-15rem)]'
          />
        )}

        <div className='space-y-6 md:space-y-9'>
          <h3 className='text-3xl md:text-4xl font-semibold'>
            Here is a{' '}
            <span className='underline decoration-primary/50'>little</span>{' '}
            background:
          </h3>

          <p className='text-sm md:text-base xl:text-lg'>
            {info?.backgroundInformation ?? 'Nothing to see here...'}
          </p>
        </div>
      </div>
    </Section>
  );
}
