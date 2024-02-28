import { ImageResponse } from 'next/og';

// Route segment config
export const runtime = 'edge';

// Image metadata
export const alt = 'Reece Donovan - Portfolio';
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

// Image generation
export default function Image() {
  return new ImageResponse(
    (
      // ImageResponse JSX element
      <img
        src='https://github.com/ReeceDonovan.png'
        alt='Profile Picture'
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover', // Ensures the image covers the area without stretching.
        }}
      />
    ),
    // ImageResponse options
    {
      ...size,
    }
  );
}
