'use client'; // Error components must be client-side only

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gray-950 text-white'>
      <h2 className='text-2xl font-semibold mb-4 text-gray-200'>Failed to load gallery.</h2>
      <p className='text-gray-400 mb-8'>An error occurred loading the gallery. Please try again.</p>
      <button onClick={() => reset()} className='heroButton text-gray-300 hover:text-primary'>
        Try again
      </button>
    </div>
  );
}
