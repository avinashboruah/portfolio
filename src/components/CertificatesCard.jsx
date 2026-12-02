import { useState } from 'react';
import { useSound } from '../context/SoundContext';

function CertificatesCard({ Title, Image, description, link }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const { playSFX } = useSound();

  return (
    <div className='w-full sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-32px)/3)] min-h-[250px] shrink-0 snap-start border border-[#BFACB5] dark:border-[#BFACB5]/40 text-[#172121] dark:text-[#E5D0CC] p-4 flex flex-col rounded-sm hover:border-[#0F766E]/60 dark:hover:border-[#2DD4BF]/50 hover:shadow-md transition-all duration-300'>

      <h1 className='font-bold text-sm font-press mb-4 break-words'>{Title}</h1>
      <div className='relative w-full h-40 sm:h-48 lg:h-56 my-2 overflow-hidden rounded'>
        {!imageLoaded && (
          <div className='absolute inset-0 bg-[#7F7B82] dark:bg-[#E5D0CC] rounded animate-pulse' />
        )}
        <img
          src={Image}
          alt={Title}
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover rounded transition-opacity duration-300 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
      <p className='text-xs min-h-0 sm:min-h-[72px] line-clamp-2 sm:line-clamp-4 text-[#172121]/75 dark:text-white/60 mb-3'>
        {description}
      </p>

      <div className='flex justify-between items-center text-[#7F7B82] dark:text-[#BFACB5] mt-auto gap-x-4'>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSFX('open')}
            className='underline cursor-pointer text-sm py-1.5 px-2 -ml-2 text-[#7F7B82] dark:text-[#E5D0CC]/80 hover:text-[#BFACB5] dark:hover:text-[#BFACB5]'
          >
            Live
          </a>
        )}
      </div>
    </div>
  );
}

export default CertificatesCard;
