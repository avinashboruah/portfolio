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

  return (
    <div className='w-full max-w-[964px] mx-auto px-4'>
      <div
        ref={scrollRef}
        onScroll={updateScrollButtons}
        className='flex gap-4 overflow-x-auto py-4 horizontal-scroll scroll-smooth snap-x snap-mandatory'
      >
        {children}
      </div>

      {(canScrollLeft || canScrollRight) && (
        <div className='flex justify-end items-center gap-2 mt-1'>
          <button
            type='button'
            onClick={() => scrollByPage(-1)}
            disabled={!canScrollLeft}
            aria-label={`Previous ${label}`}
            className={`p-2 rounded border border-[#BFACB5] dark:border-[#BFACB5]/40 transition-all ${
              canScrollLeft
                ? 'text-[#172121] dark:text-[#E5D0CC] hover:bg-[#BFACB5]/20 dark:hover:bg-[#444554] active:scale-95 cursor-pointer'
                : 'text-[#172121]/25 dark:text-[#E5D0CC]/25 cursor-not-allowed'
            }`}
          >
            <FiChevronLeft size={16} />
          </button>
          <button
            type='button'
            onClick={() => scrollByPage(1)}
            disabled={!canScrollRight}
            aria-label={`Next ${label}`}
            className={`p-2 rounded border border-[#BFACB5] dark:border-[#BFACB5]/40 transition-all ${
              canScrollRight
                ? 'text-[#172121] dark:text-[#E5D0CC] hover:bg-[#BFACB5]/20 dark:hover:bg-[#444554] active:scale-95 cursor-pointer'
                : 'text-[#172121]/25 dark:text-[#E5D0CC]/25 cursor-not-allowed'
            }`}
          >
            <FiChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

export default CarouselWrapper;
