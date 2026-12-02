import { FaGithub } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { useSound } from "../context/SoundContext";


function ProjectCard({ projectName, description, link, github, tech }) {
  const { playSFX } = useSound();

  return (
    <div className='w-full sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-32px)/3)] min-h-[270px] shrink-0 snap-start border border-[#BFACB5] dark:border-[#BFACB5]/40 text-[#172121] dark:text-[#E5D0CC] p-4 flex flex-col rounded-sm hover:border-[#0F766E]/60 dark:hover:border-[#2DD4BF]/50 hover:shadow-md transition-all duration-300'>

      <h1 className='font-bold text-sm font-press mb-2 break-words'>{projectName}</h1>

      <p className='text-xs line-clamp-3 text-[#172121]/75 dark:text-white/60 mb-3'>
        {description}
      </p>

      <div className="mb-3 flex flex-wrap gap-2">
        {tech.map((techs, index) => (
          <button
            key={index}
            type="button"
            onClick={() => playSFX('press')}
            className="border border-[#BFACB5] dark:border-[#BFACB5]/40 py-1 px-2 text-xs rounded whitespace-nowrap hover:bg-[#BFACB5]/10 cursor-default"
          >
            {techs}
          </button>
        ))}
      </div>

      <div className='flex justify-between items-center text-[#7F7B82] dark:text-[#BFACB5] mt-auto gap-x-4'>
        {link.startsWith('/') ? (
          <Link
            to={link}
            onClick={() => playSFX('open')}
            className='underline cursor-pointer text-sm py-1.5 px-2 -ml-2 text-[#7F7B82] dark:text-[#E5D0CC]/80 hover:text-[#BFACB5] dark:hover:text-[#BFACB5]'
          >
            Live
          </Link>
        ) : (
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
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playSFX('open')}
          aria-label={`${projectName} GitHub repository`}
          className='cursor-pointer p-1.5 -mr-1.5 text-[#7F7B82] dark:text-[#E5D0CC]/80 hover:text-[#BFACB5] dark:hover:text-[#BFACB5]'
        >
          <FaGithub size={25} />
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;
