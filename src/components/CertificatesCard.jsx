import { useState } from 'react';
import { FiMaximize2 } from 'react-icons/fi';
import { useSound } from '../context/SoundContext';

function CertificatesCard({ Title, Image, isBadge, description, link, onPreview }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const { playSFX } = useSound();

  const handleOpenPreview = () => {
    if (!onPreview) return;
    playSFX('open');
    onPreview();
  };

  return (
    <div className='w-full sm:w-[calc((100%-16px)/2)] min-h-[250px] shrink-0 snap-start border border-[#BFACB5] dark:border-[#BFACB5]/40 text-[#172121] dark:text-[#E5D0CC] p-4 flex flex-col rounded-sm hover:border-[#0F766E]/60 dark:hover:border-[#2DD4BF]/50 hover:shadow-md transition-all duration-300'>

      <h1 className='font-bold text-sm font-press mb-4 break-words'>{Title}</h1>

      <button
        type='button'
        onClick={handleOpenPreview}
        aria-label={`View ${Title} certificate`}
        className={`relative w-full h-44 sm:h-52 lg:h-60 my-2 overflow-hidden rounded group cursor-pointer text-left ${
          isBadge ? 'bg-[#172121]/10 dark:bg-[#172121]/40 p-2' : ''
        }`}
      >
        {!imageLoaded && (
          <div className='absolute inset-0 bg-[#7F7B82] dark:bg-[#E5D0CC] rounded animate-pulse' />
        )}
        <img
          src={Image}
          alt={Title}
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full rounded transition-all duration-300 group-hover:scale-105 ${
            isBadge ? 'object-contain' : 'object-cover'
          } ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <span className='absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#172121]/85 text-[#E5D0CC] text-[10px] font-semibold backdrop-blur-xs border border-[#BFACB5]/30 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity'>
          <FiMaximize2 size={11} className='text-[#2DD4BF]' />
          <span>View</span>
        </span>
      </button>

      <p className='text-xs min-h-0 sm:min-h-[72px] line-clamp-2 sm:line-clamp-4 text-[#172121]/75 dark:text-white/60 mb-3'>
        {description}
      </p>

      {link && (
        <div className='flex justify-between items-center text-[#7F7B82] dark:text-[#BFACB5] mt-auto gap-x-4'>
          <a
            href={link}
            target='_blank'
            rel='noopener noreferrer'
            onClick={() => playSFX('open')}
            className='underline cursor-pointer text-sm py-1.5 px-2 -ml-2 text-[#7F7B82] dark:text-[#E5D0CC]/80 hover:text-[#BFACB5] dark:hover:text-[#BFACB5]'
          >
            Verify
          </a>
        </div>
      )}
    </div>
  );
}

export default CertificatesCard;
