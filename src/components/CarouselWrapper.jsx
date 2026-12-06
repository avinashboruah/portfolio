import {
  Children,
  cloneElement,
  isValidElement,
  useRef,
  useState,
  useEffect,
  useCallback,
} from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useSound } from '../context/SoundContext';

const AUTO_SCROLL_SPEED_PX = 48;

function getLoopStride(el, count) {
  if (!el || count <= 0 || el.children.length <= count) return 0;
  return el.children[count].offsetLeft - el.children[0].offsetLeft;
}

function CarouselWrapper({
  children,
  itemCount,
  label,
  loop = false,
  autoScroll = false,
  paused = false,
}) {
  const scrollRef = useRef(null);
  const floatScrollRef = useRef(0);
  const interactionPauseRef = useRef(false);
  const manualAnimFrameRef = useRef(null);
  const touchResumeTimerRef = useRef(null);
  const { playSFX } = useSound();
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const isAutoLoop = autoScroll && itemCount > 1;

  const updateScrollButtons = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    if (isAutoLoop) {
      setCanScrollLeft(true);
      setCanScrollRight(true);
      return;
    }
    const hasOverflow = el.scrollWidth > el.clientWidth + 4;
    if (loop) {
      setCanScrollLeft(hasOverflow);
      setCanScrollRight(hasOverflow);
      return;
    }
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, [isAutoLoop, loop]);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [updateScrollButtons, itemCount]);

  // Continuous seamless auto-scroll loop when enabled
  useEffect(() => {
    if (!isAutoLoop) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let rafId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const el = scrollRef.current;
      if (el && !paused && !interactionPauseRef.current && !manualAnimFrameRef.current) {
        const stride = getLoopStride(el, itemCount);
        if (stride > 0) {
          // Sync with manual scroll changes if the user scrolled via wheel/touch
          if (Math.abs(el.scrollLeft - floatScrollRef.current) > 2) {
            floatScrollRef.current = el.scrollLeft;
          }

          floatScrollRef.current += AUTO_SCROLL_SPEED_PX * dt;
          if (floatScrollRef.current >= stride) {
            floatScrollRef.current -= stride;
          }
          el.scrollLeft = floatScrollRef.current;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [isAutoLoop, itemCount, paused]);

  useEffect(() => {
    return () => {
      if (manualAnimFrameRef.current) cancelAnimationFrame(manualAnimFrameRef.current);
      if (touchResumeTimerRef.current) clearTimeout(touchResumeTimerRef.current);
    };
  }, []);

  const handleTrackScroll = () => {
    const el = scrollRef.current;
    if (isAutoLoop && el) {
      const stride = getLoopStride(el, itemCount);
      if (stride > 0 && el.scrollLeft >= stride) {
        el.scrollLeft -= stride;
        floatScrollRef.current = el.scrollLeft;
      }
    }
    updateScrollButtons();
  };

  const scrollByPage = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    playSFX('swipe');
    const step = el.clientWidth + 16; // Matches gap-4 (16px) between card groups

    if (!isAutoLoop) {
      if (loop) {
        if (direction > 0 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
          el.scrollTo({ left: 0, behavior: 'smooth' });
          return;
        }
        if (direction < 0 && el.scrollLeft <= 8) {
          el.scrollTo({ left: el.scrollWidth - el.clientWidth, behavior: 'smooth' });
          return;
        }
      }
      el.scrollBy({ left: direction * step, behavior: 'smooth' });
      return;
    }

    const stride = getLoopStride(el, itemCount);
    if (stride <= 0) return;

    if (manualAnimFrameRef.current) {
      cancelAnimationFrame(manualAnimFrameRef.current);
      manualAnimFrameRef.current = null;
    }

    let start = el.scrollLeft;
    if (direction < 0 && start < step) {
      start += stride;
      el.scrollLeft = start;
    }

    const distance = direction * step;
    const duration = 420;
    const startTime = performance.now();

    const animateStep = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      let nextPos = start + distance * eased;
      nextPos = ((nextPos % stride) + stride) % stride;
      el.scrollLeft = nextPos;
      floatScrollRef.current = nextPos;

      if (progress < 1) {
        manualAnimFrameRef.current = requestAnimationFrame(animateStep);
      } else {
        manualAnimFrameRef.current = null;
      }
    };

    manualAnimFrameRef.current = requestAnimationFrame(animateStep);
  };

  const handlePointerPause = (isPaused) => {
    if (!isAutoLoop) return;
    interactionPauseRef.current = isPaused;
    if (!isPaused && scrollRef.current) {
      floatScrollRef.current = scrollRef.current.scrollLeft;
    }
  };

  const handleTouchStart = () => {
    if (!isAutoLoop) return;
    if (touchResumeTimerRef.current) clearTimeout(touchResumeTimerRef.current);
    interactionPauseRef.current = true;
  };

  const handleTouchEnd = () => {
    if (!isAutoLoop) return;
    if (touchResumeTimerRef.current) clearTimeout(touchResumeTimerRef.current);
    touchResumeTimerRef.current = setTimeout(() => {
      interactionPauseRef.current = false;
      if (scrollRef.current) {
        floatScrollRef.current = scrollRef.current.scrollLeft;
      }
    }, 1200);
  };

  const hasControls = isAutoLoop || canScrollLeft || canScrollRight;
  const leftEnabled = isAutoLoop || canScrollLeft;
  const rightEnabled = isAutoLoop || canScrollRight;

  const navButtonClass = (enabled) =>
    `hidden sm:flex shrink-0 w-9 h-9 items-center justify-center rounded border border-[#BFACB5] dark:border-[#BFACB5]/40 transition-all ${
      enabled
        ? 'text-[#172121] dark:text-[#E5D0CC] hover:bg-[#BFACB5]/20 dark:hover:bg-[#444554] hover:border-[#0F766E]/60 dark:hover:border-[#2DD4BF]/50 active:scale-95 cursor-pointer'
        : 'text-[#172121]/25 dark:text-[#E5D0CC]/25 cursor-not-allowed'
    }`;

  const loopedChildren = isAutoLoop
    ? Children.toArray(children).map((child, idx) =>
        isValidElement(child)
          ? cloneElement(child, { key: `loop-${child.key ?? idx}` })
          : child
      )
    : null;

  return (
    <div
      className='w-full max-w-7xl mx-auto flex items-center px-4 sm:px-6 gap-0 sm:gap-3'
      onMouseEnter={() => handlePointerPause(true)}
      onMouseLeave={() => handlePointerPause(false)}
      onFocusCapture={() => handlePointerPause(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          handlePointerPause(false);
        }
      }}
    >
      {hasControls ? (
        <button
          type='button'
          onClick={() => scrollByPage(-1)}
          disabled={!leftEnabled}
          aria-label={`Previous ${label}`}
          className={navButtonClass(leftEnabled)}
        >
          <FiChevronLeft size={18} />
        </button>
      ) : (
        <div className='hidden sm:block shrink-0 w-9' aria-hidden='true' />
      )}

      <div
        ref={scrollRef}
        onScroll={handleTrackScroll}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`flex-1 min-w-0 flex gap-4 overflow-x-auto py-4 horizontal-scroll ${
          isAutoLoop ? '' : 'scroll-smooth snap-x snap-mandatory'
        }`}
      >
        {children}
        {loopedChildren}
      </div>

      {hasControls ? (
        <button
          type='button'
          onClick={() => scrollByPage(1)}
          disabled={!rightEnabled}
          aria-label={`Next ${label}`}
          className={navButtonClass(rightEnabled)}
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
