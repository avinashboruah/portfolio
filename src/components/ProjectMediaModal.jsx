import { useEffect, useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { FiX, FiChevronLeft, FiChevronRight, FiPlayCircle, FiImage } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa6';
import { useSound } from '../context/SoundContext';

function ProjectMediaModal({ project, onClose }) {
  const { playSFX } = useSound();

  const mediaItems = useMemo(() => {
    if (!project?.media) return [];
    const items = [];
    if (project.media.demo) {
      items.push({ ...project.media.demo, type: 'demo' });
    }
    if (Array.isArray(project.media.images)) {
      project.media.images.forEach((img) => items.push({ ...img, type: 'image' }));
    }
    return items;
  }, [project]);

  const [activeIndex, setActiveIndex] = useState(() => project?.media?.initialIndex ?? 0);
  const [loadedSrc, setLoadedSrc] = useState(null);

  useEffect(() => {
    setActiveIndex(project?.media?.initialIndex ?? 0);
  }, [project]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        playSFX('close');
        onClose();
      } else if (e.key === 'ArrowLeft' && mediaItems.length > 1) {
        playSFX('swipe');
        setActiveIndex((prev) => (prev - 1 + mediaItems.length) % mediaItems.length);
      } else if (e.key === 'ArrowRight' && mediaItems.length > 1) {
        playSFX('swipe');
        setActiveIndex((prev) => (prev + 1) % mediaItems.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mediaItems.length, onClose, playSFX]);

  if (!project || mediaItems.length === 0) return null;

  const currentItem = mediaItems[activeIndex] || mediaItems[0];
  const isVideo = /\.(mp4|webm|ogg)$/i.test(currentItem.src);
  const isLoaded = loadedSrc === currentItem.src;

  const goTo = (index) => {
    playSFX('swipe');
    setActiveIndex(index);
  };

  const step = (delta) => {
    playSFX('swipe');
    setActiveIndex((prev) => (prev + delta + mediaItems.length) % mediaItems.length);
  };

  return createPortal(
    <div
      className='fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm'
      role='dialog'
      aria-modal='true'
      aria-label={`${project.projectName} media preview`}
      onClick={() => {
        playSFX('close');
        onClose();
      }}
    >
      <div
        className='w-full max-w-4xl max-h-[92vh] flex flex-col rounded-sm border border-[#BFACB5] dark:border-[#BFACB5]/40 bg-[#E5D0CC] dark:bg-[#172121] text-[#172121] dark:text-[#E5D0CC] shadow-2xl overflow-hidden'
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className='flex items-center justify-between gap-3 px-4 py-3 border-b border-[#BFACB5]/40 bg-[#BFACB5]/15 dark:bg-[#444554]/40'>
          <div className='min-w-0'>
            <h2 className='font-press text-xs sm:text-sm truncate'>{project.projectName}</h2>
            <p className='text-[11px] text-[#0F766E] dark:text-[#2DD4BF] font-semibold mt-0.5 flex items-center gap-1.5'>
              {currentItem.type === 'demo' ? <FiPlayCircle size={13} /> : <FiImage size={13} />}
              <span>{currentItem.label}</span>
              <span className='text-[#172121]/50 dark:text-[#E5D0CC]/50 font-normal'>
                ({activeIndex + 1} / {mediaItems.length})
              </span>
            </p>
          </div>

          <div className='flex items-center gap-2 shrink-0'>
            {project.github && (
              <a
                href={project.github}
                target='_blank'
                rel='noopener noreferrer'
                onClick={() => playSFX('open')}
                className='hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#BFACB5] dark:border-[#BFACB5]/40 text-xs font-semibold hover:bg-[#BFACB5]/20 dark:hover:bg-[#444554] transition-colors'
              >
                <FaGithub size={14} />
                <span>GitHub</span>
              </a>
            )}

            <button
              type='button'
              onClick={() => {
                playSFX('close');
                onClose();
              }}
              aria-label='Close preview'
              className='p-2 rounded hover:bg-[#BFACB5]/25 dark:hover:bg-[#444554] active:scale-95 transition-all cursor-pointer'
            >
              <FiX size={18} />
            </button>
          </div>
        </div>

        {/* Main Media Viewport */}
        <div className='relative flex-1 min-h-[220px] sm:min-h-[380px] bg-black/10 dark:bg-black/40 flex items-center justify-center overflow-hidden p-2 sm:p-4'>
          {!isLoaded && (
            <div className='absolute inset-0 flex items-center justify-center text-xs font-mono text-[#172121]/70 dark:text-[#E5D0CC]/70'>
              Loading {currentItem.type === 'demo' ? 'demo preview' : 'screenshot'}...
            </div>
          )}

          {isVideo ? (
            <video
              key={currentItem.src}
              src={currentItem.src}
              controls
              autoPlay
              playsInline
              muted
              loop
              onLoadedData={() => setLoadedSrc(currentItem.src)}
              className={`max-h-[58vh] w-auto max-w-full object-contain rounded transition-opacity duration-200 ${
                isLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ) : (
            <img
              key={currentItem.src}
              src={currentItem.src}
              alt={`${project.projectName} — ${currentItem.label}`}
              onLoad={() => setLoadedSrc(currentItem.src)}
              className={`max-h-[58vh] w-auto max-w-full object-contain rounded transition-opacity duration-200 ${
                isLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          {mediaItems.length > 1 && (
            <>
              <button
                type='button'
                onClick={() => step(-1)}
                aria-label='Previous media'
                className='absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#E5D0CC]/90 dark:bg-[#172121]/85 border border-[#BFACB5]/60 text-[#172121] dark:text-[#E5D0CC] hover:scale-105 active:scale-95 transition-all cursor-pointer shadow'
              >
                <FiChevronLeft size={18} />
              </button>
              <button
                type='button'
                onClick={() => step(1)}
                aria-label='Next media'
                className='absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#E5D0CC]/90 dark:bg-[#172121]/85 border border-[#BFACB5]/60 text-[#172121] dark:text-[#E5D0CC] hover:scale-105 active:scale-95 transition-all cursor-pointer shadow'
              >
                <FiChevronRight size={18} />
              </button>
            </>
          )}
        </div>

        {/* Selector Strip */}
        {mediaItems.length > 1 && (
          <div className='flex items-center gap-2 px-3 sm:px-4 py-3 border-t border-[#BFACB5]/30 overflow-x-auto horizontal-scroll bg-[#BFACB5]/10 dark:bg-[#444554]/20'>
            {mediaItems.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.src}
                  type='button'
                  onClick={() => goTo(idx)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0F766E] dark:bg-[#2DD4BF] text-white dark:text-[#172121] border-transparent'
                      : 'border-[#BFACB5]/50 text-[#172121]/80 dark:text-[#E5D0CC]/80 hover:bg-[#BFACB5]/20 dark:hover:bg-[#444554]'
                  }`}
                >
                  {item.type === 'demo' ? <FiPlayCircle size={13} /> : <FiImage size={13} />}
                  <span className='whitespace-nowrap'>{item.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

export default ProjectMediaModal;
