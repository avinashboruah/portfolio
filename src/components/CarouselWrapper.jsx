import { useRef, useState, useEffect, useCallback } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useSound } from '../context/SoundContext';

function CarouselWrapper({ children, itemCount, label }) {
  const scrollRef = useRef(null);
  const { playSFX } = useSound();
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [updateScrollButtons, itemCount]);

  const scrollByPage = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    playSFX('swipe');
    const step = el.clientWidth + 16; // Matches gap-4 (16px) between card groups
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const hasControls = canScrollLeft || canScrollRight;

  const navButtonClass = (enabled) =>
    `hidden sm:flex shrink-0 w-9 h-9 items-center justify-center rounded border border-[#BFACB5] dark:border-[#BFACB5]/40 transition-all ${
      enabled
        ? 'text-[#172121] dark:text-[#E5D0CC] hover:bg-[#BFACB5]/20 dark:hover:bg-[#444554] hover:border-[#0F766E]/60 dark:hover:border-[#2DD4BF]/50 active:scale-95 cursor-pointer'
        : 'text-[#172121]/25 dark:text-[#E5D0CC]/25 cursor-not-allowed'
    }`;

  return (
    <div className='w-full max-w-7xl mx-auto flex items-center px-4 sm:px-6 gap-0 sm:gap-3'>
      {hasControls ? (
        <button
          type='button'
          onClick={() => scrollByPage(-1)}
          disabled={!canScrollLeft}
          aria-label={`Previous ${label}`}
          className={navButtonClass(canScrollLeft)}
        >
          <FiChevronLeft size={18} />
        </button>
      ) : (
        <div className='hidden sm:block shrink-0 w-9' aria-hidden='true' />
      )}

      <div
        ref={scrollRef}
        onScroll={updateScrollButtons}
        className='flex-1 min-w-0 flex gap-4 overflow-x-auto py-4 horizontal-scroll scroll-smooth snap-x snap-mandatory'
      >
        {children}
      </div>

      {hasControls ? (
        <button
          type='button'
          onClick={() => scrollByPage(1)}
          disabled={!canScrollRight}
          aria-label={`Next ${label}`}
          className={navButtonClass(canScrollRight)}
        >
          <FiChevronRight size={18} />
        </button>
      ) : (
        <div className='hidden sm:block shrink-0 w-9' aria-hidden='true' />
      )}
    </div>
  );
}

export default CarouselWrapper;
