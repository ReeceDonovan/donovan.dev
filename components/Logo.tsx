import Image from 'next/image';
import type { Image as SanityImage } from 'sanity';

import { urlForImage } from '@/sanity/lib/image';

type Props = {
  image?: SanityImage;
  name?: string;
  size: number;
  className?: string;
};

export default function Logo({ image, name, size, className = '' }: Props) {
  if (!image?.asset) return null;

  // Width only: asking for a height too makes Sanity cut past the editor's crop.
  const src = urlForImage(image)
    .width(size * 2)
    .url();

  return (
    <Image
      src={src}
      alt={name ? `${name} logo` : 'Logo'}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`flex-shrink-0 object-contain ${className}`}
    />
  );
}
