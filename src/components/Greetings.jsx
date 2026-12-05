import { useState } from 'react'
import { FaFileDownload, FaEye } from "react-icons/fa"
import { useSound } from '../context/SoundContext'

const resumes = {
    fullstack: {
        role: "Full Stack Developer",
        label: "Full Stack",
        path: "/assets/full stack resume.png",
        filename: "Avinash_Boruah_Full_Stack_Resume.png"
    },
    ai: {
        role: "AI Engineer",
        label: "AI Engineer",
        path: "/assets/ai engineer resume.png",
        filename: "Avinash_Boruah_AI_Engineer_Resume.png"
    }
}

function Greetings() {
    const [selectedResume, setSelectedResume] = useState('fullstack')
    const currentResume = resumes[selectedResume]
    const { playSFX } = useSound()

    const handleSelectResume = (key) => {
        if (key !== selectedResume) {
            setSelectedResume(key)
            playSFX('select')
        }
    }

    const handleViewResume = (path) => {
        playSFX('open')
        window.open(encodeURI(path), '_blank')
    }

    const handleDownloadResume = (path, filename) => {
        playSFX('complete')
        const link = document.createElement('a')
        link.href = encodeURI(path)
        link.download = filename
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
    }

    return (
        <div className='flex flex-col mx-auto w-full max-w-7xl py-2 px-4 sm:px-6 text-center space-y-3 text-[#172121] dark:text-[#E5D0CC]'>
            <div className='font-press font-bold text-xs sm:text-base md:text-lg'>
                <h1>Hi, I'm Avinash Boruah</h1>
            </div>
            <div className='text-sm sm:text-base font-medium'>
                <h1>{`{ ${currentResume.role} }`}</h1>
            </div>
            <div className='font-semibold max-w-xs sm:max-w-2xl mx-auto text-sm sm:text-base'>
                <p>A curious software developer ... exploring full-stack development and AI, learning as I build</p>
            </div>

            {/* Resume Selection Toggle */}
            <div className='pt-2 flex flex-col items-center gap-3'>
                <div className='inline-flex p-1 rounded-full bg-[#BFACB5]/20 dark:bg-[#444554]/50 border border-[#BFACB5]/40'>
                    <button
                        type='button'
                        onClick={() => handleSelectResume('fullstack')}
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                            selectedResume === 'fullstack'
                                ? 'bg-[#BFACB5] text-[#172121] shadow-sm'
                                : 'text-[#172121]/70 dark:text-[#E5D0CC]/70 hover:text-[#172121] dark:hover:text-[#E5D0CC]'
                        }`}
                    >
                        Full Stack
                    </button>
                    <button
                        type='button'
                        onClick={() => handleSelectResume('ai')}
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                            selectedResume === 'ai'
                                ? 'bg-[#BFACB5] text-[#172121] shadow-sm'
                                : 'text-[#172121]/70 dark:text-[#E5D0CC]/70 hover:text-[#172121] dark:hover:text-[#E5D0CC]'
                        }`}
                    >
                        AI Engineer
                    </button>
                </div>

                {/* Resume Action Buttons */}
                <div className='grid grid-cols-2 sm:flex sm:flex-row gap-2.5 sm:gap-3 w-full max-w-xs sm:max-w-none sm:w-auto mx-auto'>
                    <button
                        onClick={() => handleViewResume(currentResume.path)}
                        className='flex items-center justify-center gap-2 px-3 sm:px-5 py-2.5 sm:py-2 bg-[#BFACB5] dark:bg-[#BFACB5] text-[#172121] rounded hover:bg-[#7F7B82] dark:hover:bg-[#7F7B82] transition-all duration-300 sm:hover:scale-105 active:scale-95 font-semibold text-xs sm:text-sm cursor-pointer'
                    >
                        <FaEye size={16} className='shrink-0' />
                        <span className='sm:hidden'>View</span>
                        <span className='hidden sm:inline'>View Resume ({currentResume.label})</span>
                    </button>

                    <button
                        onClick={() => handleDownloadResume(currentResume.path, currentResume.filename)}
                        className='flex items-center justify-center gap-2 px-3 sm:px-5 py-2.5 sm:py-2 border border-[#BFACB5] dark:border-[#BFACB5] text-[#172121] dark:text-[#E5D0CC] rounded hover:bg-[#BFACB5]/20 dark:hover:bg-[#444554] transition-all duration-300 sm:hover:scale-105 active:scale-95 font-semibold text-xs sm:text-sm cursor-pointer'
                    >
                        <FaFileDownload size={16} className='shrink-0' />
                        <span className='sm:hidden'>Download</span>
                        <span className='hidden sm:inline'>Download ({currentResume.label})</span>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Greetings