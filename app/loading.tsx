export default function LoadingHome() {
  return (
    <div className='min-h-screen bg-gray-950 animate-pulse flex flex-col items-center justify-center gap-4'>
      {/* Avatar circle */}
      <div className='rounded-full bg-gray-800 h-32 w-32' />
      {/* Name line */}
      <div className='h-6 bg-gray-800 rounded w-64' />
      {/* Role/tagline line */}
      <div className='h-4 bg-gray-800 rounded w-48' />
      {/* Nav buttons row */}
      <div className='flex gap-4 mt-4'>
        <div className='h-8 bg-gray-800 rounded-full w-24' />
        <div className='h-8 bg-gray-800 rounded-full w-24' />
        <div className='h-8 bg-gray-800 rounded-full w-24' />
      </div>
    </div>
  );
}
