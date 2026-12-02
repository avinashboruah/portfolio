import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaGithub } from 'react-icons/fa6';
import { FiArrowRight, FiImage } from 'react-icons/fi';
import { currentProject } from '../data/ProjectData';
import { useSound } from '../context/SoundContext';
import CurrentProjectSkeleton from './CurrentProjectSkeleton';

let hasLoadedCurrentProject = false;
let hasLoadedCurrentProjectImage = false;

function CurrentProject() {
  const { playSFX } = useSound();
  const [loading, setLoading] = useState(() => !hasLoadedCurrentProject);
  const [imageLoaded, setImageLoaded] = useState(() => hasLoadedCurrentProjectImage);

  useEffect(() => {
    if (hasLoadedCurrentProject) return;
    const timer = setTimeout(() => {
      hasLoadedCurrentProject = true;
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!currentProject) return null;
  if (loading) return <CurrentProjectSkeleton />;

  return (
    <section className='w-full flex flex-col gap-y-3'>
      {/* Section Header */}
      <div className='mx-auto px-4'>
        <h1 className='font-press text-[#0F766E] dark:text-[#2DD4BF] text-center text-sm sm:text-base'>
          CURRENT PROJECT
        </h1>
      </div>

      {/* Spotlight Card */}
      <div className='w-full max-w-7xl mx-auto px-4 sm:px-6'>
        <div className='border border-[#BFACB5] dark:border-[#BFACB5]/40 rounded-sm p-5 sm:p-8 lg:p-10 bg-[#E5D0CC]/20 dark:bg-[#444554]/30 backdrop-blur-md shadow-sm transition-all duration-300 hover:shadow-md'>
          {/* Header Row: Status Badge */}
          <div className='flex items-center justify-between gap-3 mb-5 flex-wrap'>
            <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#0F766E]/10 dark:bg-[#2DD4BF]/15 text-[#0F766E] dark:text-[#2DD4BF] border border-[#0F766E]/30 dark:border-[#2DD4BF]/40'>
              <span className='relative flex h-2 w-2'>
                <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0F766E] dark:bg-[#2DD4BF] opacity-75'></span>
                <span className='relative inline-flex rounded-full h-2 w-2 bg-[#0F766E] dark:bg-[#2DD4BF]'></span>
              </span>
              <span>{currentProject.status}</span>
            </div>

            <Link
              to={currentProject.progressPath || '/poiesis'}
              onClick={() => playSFX('select')}
              className='hidden sm:flex text-xs sm:text-sm font-mono text-[#0F766E] dark:text-[#2DD4BF] hover:underline items-center gap-1 cursor-pointer'
            >
              <span>Explore Architecture & Progress</span>
              <FiArrowRight size={14} />
            </Link>
          </div>

          {/* Two-Column Content: Details + Large Image Showcase */}
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center'>
            {/* Left: Details */}
            <div className='lg:col-span-6 flex flex-col'>
              <div className='space-y-1.5 mb-4'>
                <Link
                  to={currentProject.progressPath || '/poiesis'}
                  onClick={() => playSFX('select')}
                  className='group inline-block cursor-pointer'
                >
                  <h2 className='text-2xl sm:text-3xl lg:text-4xl font-bold font-press text-[#172121] dark:text-[#E5D0CC] group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] transition-colors'>
                    {currentProject.name}
                  </h2>
                </Link>
                <p className='text-sm sm:text-base font-semibold text-[#0F766E] dark:text-[#2DD4BF]'>
                  {currentProject.tagline}
                </p>
              </div>

              <p className='text-xs sm:text-sm lg:text-base text-[#172121]/80 dark:text-[#E5D0CC]/80 leading-relaxed mb-5 line-clamp-3 sm:line-clamp-none'>
                {currentProject.description}
              </p>

              {/* Tech Stack Pills */}
              <div className='flex flex-wrap gap-2 mb-6'>
                {currentProject.tech.map((techItem, index) => (
                  <button
                    key={index}
                    type='button'
                    onClick={() => playSFX('press')}
                    className={`${
                      index >= 3 ? 'hidden sm:inline-flex' : 'inline-flex'
                    } border border-[#BFACB5] dark:border-[#BFACB5]/40 py-1 px-2.5 text-xs rounded whitespace-nowrap hover:bg-[#BFACB5]/20 dark:hover:bg-[#444554] text-[#172121] dark:text-[#E5D0CC] transition-colors cursor-default`}
                  >
                    {techItem}
                  </button>
                ))}
                {currentProject.tech.length > 3 && (
                  <span className='sm:hidden border border-[#BFACB5]/60 dark:border-[#BFACB5]/30 py-1 px-2 text-xs rounded text-[#172121]/70 dark:text-[#E5D0CC]/70'>
                    +{currentProject.tech.length - 3}
                  </span>
                )}
              </div>

              {/* Action Buttons */}
              <div className='flex items-center gap-3 sm:gap-4'>
                <Link
                  to={currentProject.progressPath || '/poiesis'}
                  onClick={() => playSFX('select')}
                  className='inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 bg-[#BFACB5] dark:bg-[#BFACB5] text-[#172121] rounded hover:bg-[#7F7B82] dark:hover:bg-[#7F7B82] transition-all sm:hover:scale-105 active:scale-95 font-semibold text-xs sm:text-sm cursor-pointer shadow-sm'
                >
                  <span>View Progress & Roadmap</span>
                  <FiArrowRight size={16} className='shrink-0' />
                </Link>

                <a
                  href={currentProject.github}
                  target='_blank'
                  rel='noopener noreferrer'
                  onClick={() => playSFX('open')}
                  aria-label='Poiesis GitHub repository'
                  title='GitHub Repository'
                  className='inline-flex items-center justify-center p-2.5 rounded border border-[#BFACB5] dark:border-[#BFACB5]/50 text-[#172121] dark:text-[#E5D0CC] hover:bg-[#BFACB5]/20 dark:hover:bg-[#444554] hover:border-[#0F766E]/60 dark:hover:border-[#2DD4BF]/50 transition-all sm:hover:scale-105 active:scale-95 cursor-pointer'
                >
                  <FaGithub size={22} />
                </a>
              </div>
            </div>

            {/* Right: Large Dedicated Project Image Space (shown first on mobile when image exists) */}
            <div
              className={`lg:col-span-6 w-full order-first lg:order-last ${
                !currentProject.image ? 'hidden lg:block' : ''
              }`}
            >
              <div
                className={`relative w-full aspect-video rounded-sm overflow-hidden border flex items-center justify-center ${
                  currentProject.image
                    ? 'border-[#BFACB5]/50 dark:border-[#BFACB5]/40 bg-[#172121]/40 shadow-md'
                    : 'min-h-[220px] sm:min-h-[300px] lg:min-h-[340px] border-dashed border-[#BFACB5]/60 dark:border-[#BFACB5]/40 bg-[#BFACB5]/10 dark:bg-[#172121]/40'
                }`}
              >
                {currentProject.image ? (
                  <>
                    {!imageLoaded && (
                      <div className='absolute inset-0 bg-[#7F7B82]/40 dark:bg-[#E5D0CC]/20 animate-pulse' />
                    )}
                    <img
                      src={currentProject.image}
                      alt={`${currentProject.name} preview`}
                      onLoad={() => {
                        hasLoadedCurrentProjectImage = true;
                        setImageLoaded(true);
                      }}
                      className={`w-full h-full object-cover transition-opacity duration-300 ${
                        imageLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </>
                ) : (
                  <div className='flex flex-col items-center justify-center gap-2.5 p-6 text-center'>
                    <div className='p-4 rounded-full bg-[#0F766E]/10 dark:bg-[#2DD4BF]/10 border border-[#0F766E]/25 dark:border-[#2DD4BF]/25 text-[#0F766E] dark:text-[#2DD4BF]'>
                      <FiImage size={28} />
                    </div>
                    <span className='text-sm font-mono font-semibold text-[#172121]/75 dark:text-[#E5D0CC]/75'>
                      {currentProject.name} Visual Preview
                    </span>
                    <span className='text-xs text-[#172121]/50 dark:text-[#E5D0CC]/50 max-w-xs'>
                      Dedicated showcase space for {currentProject.name} screenshot or architecture diagram
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CurrentProject;
