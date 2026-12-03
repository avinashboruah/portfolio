import { useState, useEffect } from 'react';
import { FiArrowUp } from 'react-icons/fi';
import { useSound } from '../context/SoundContext';

function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { playSFX } = useSound();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    playSFX('swipe');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type='button'
      onClick={handleClick}
      aria-label='Back to top'
      title='Back to top'
      className={`fixed bottom-5 right-5 z-40 p-3 rounded-full border border-[#BFACB5] dark:border-[#BFACB5]/40 bg-[#E5D0CC]/90 dark:bg-[#444554]/90 backdrop-blur-md text-[#172121] dark:text-[#E5D0CC] shadow-lg hover:border-[#0F766E] dark:hover:border-[#2DD4BF] hover:text-[#0F766E] dark:hover:text-[#2DD4BF] active:scale-95 transition-all duration-300 cursor-pointer ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <FiArrowUp size={18} />
    </button>
  );
}

export default BackToTop;
