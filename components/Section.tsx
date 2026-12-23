import * as motion from '@/lib/motion';

type Props = {
  id: string;
  title: string;
  children: React.ReactNode;
};

export default function Section({ id, title, children }: Props) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      id={id}
      aria-labelledby={`${id}-heading`}
      className='snap-start min-h-[100dvh] flex flex-col items-center px-5 md:px-10 pt-20 md:pt-24 pb-16 [&_:is(a,button,input,textarea)]:scroll-my-24'
    >
      <h2
        id={`${id}-heading`}
        className='uppercase tracking-[10px] md:tracking-[20px] text-gray-400 text-xl md:text-2xl pl-3'
      >
        {title}
      </h2>

      {/* A second stop, so a key press or wheel can't jump past the end of a section taller than the screen. */}
      <div className='[@media(pointer:fine)]:snap-end [@media(pointer:fine)]:snap-always [@media(pointer:fine)]:scroll-mb-16 flex-1 w-full max-w-7xl flex flex-col items-center justify-center pt-8'>
        {children}
      </div>
    </motion.section>
  );
}
