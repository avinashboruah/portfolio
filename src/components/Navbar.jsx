import React, { useContext } from 'react'
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { FiSun } from "react-icons/fi";
import { DarkThemeContext } from '../context/DarkThemeContext';
import { FaMoon } from "react-icons/fa";
import { useSound } from '../context/SoundContext';

function Navbar() {
  const { isDark, setIsDark } = useContext(DarkThemeContext)
  const { playSFX } = useSound()

  const toggleDarkTheme = () => {
    if (isDark === "dark") {
      setIsDark("")
      playSFX('toggle-off')
    } else {
      setIsDark("dark")
      playSFX('toggle-on')
    }
  }

  return (
    <nav className='fixed top-0 left-0 right-0 z-50 flex py-3 justify-center px-4 sm:px-6 pointer-events-none text-[#172121] dark:text-[#E5D0CC]'>
      <div className='flex px-3 sm:px-4 max-w-7xl w-full justify-between bg-[#E5D0CC]/85 dark:bg-[#444554]/80 backdrop-blur-lg rounded-sm items-center shadow-lg py-1.5 pointer-events-auto'>
        <div className='shrink-0'>
          <img src='/profilePic.jpeg' className='h-[29px] w-[29px] rounded-full' alt='Avinash Boruah' />
        </div>
        <div className='flex gap-x-1 md:gap-x-3 items-center'>
          <button
            type='button'
            onClick={toggleDarkTheme}
            className='p-2 cursor-pointer hover:opacity-80 active:scale-95 transition-all'
            title={isDark === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label='Toggle theme'
          >
            {isDark === "dark" ? <FaMoon size={20} /> : <FiSun size={20} />}
          </button>

          <a
            href='https://github.com/avinashboruah'
            target='_blank'
            rel='noopener noreferrer'
            onClick={() => playSFX('open')}
            className='p-2 cursor-pointer hover:opacity-80 active:scale-95 transition-all'
            title='GitHub profile'
            aria-label='GitHub profile'
          >
            <FaGithub size={20} />
          </a>
          <a
            href='https://www.linkedin.com/in/avinash-boruah-7a4380250/'
            target='_blank'
            rel='noopener noreferrer'
            onClick={() => playSFX('open')}
            className='p-2 cursor-pointer hover:opacity-80 active:scale-95 transition-all'
            title='LinkedIn profile'
            aria-label='LinkedIn profile'
          >
            <FaLinkedin size={20} />
          </a>
          <a
            href='https://x.com/avinash_boruah'
            target='_blank'
            rel='noopener noreferrer'
            onClick={() => playSFX('open')}
            className='p-2 cursor-pointer hover:opacity-80 active:scale-95 transition-all'
            title='X profile'
            aria-label='X profile'
          >
            <FaXTwitter size={20} />
          </a>
        </div>

      </div>
    </nav>
  )
}

export default Navbar