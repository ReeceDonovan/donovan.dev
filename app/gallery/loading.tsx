export default function LoadingGallery() {
  return (
    <div className='p-10 bg-gray-950 min-h-screen animate-pulse'>
      <div className='columns-2 md:columns-3 lg:columns-4 gap-2'>
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className='bg-gray-800 rounded mb-2 w-full h-48' />
        ))}
      </div>
    </div>
  );
}
