import { useState } from "react";
import { FaGithub } from "react-icons/fa6";
import { FiPlayCircle, FiMaximize2 } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useSound } from "../context/SoundContext";


function ProjectCard({ projectName, description, link, github, tech, media, onPreview }) {
  const { playSFX } = useSound();
  const [imageLoaded, setImageLoaded] = useState(false);

  const hasMedia = Boolean(media?.thumbnail || media?.demo || media?.images?.length);
  const hasLive = Boolean(link && link !== '/not-available');
  const hasDemo = Boolean(media?.demo);
  const mediaCount = (media?.images?.length || 0) + (media?.demo ? 1 : 0);

  const handlePreview = () => {
    if (!hasMedia || !onPreview) return;
    playSFX('open');
    onPreview();
  };

  return (
    <div className='w-full sm:w-[calc((100%-16px)/2)] min-h-[270px] shrink-0 snap-start border border-[#BFACB5] dark:border-[#BFACB5]/40 text-[#172121] dark:text-[#E5D0CC] p-4 flex flex-col rounded-sm hover:border-[#0F766E]/60 dark:hover:border-[#2DD4BF]/50 hover:shadow-md transition-all duration-300'>

      <h1 className='font-bold text-sm font-press mb-2 break-words'>{projectName}</h1>

      {media?.thumbnail && (
        <button
          type="button"
          onClick={handlePreview}
          aria-label={`Preview ${projectName} demo and screenshots`}
          className='relative w-full h-44 sm:h-52 lg:h-60 mb-3 overflow-hidden rounded border border-[#BFACB5]/30 group cursor-pointer text-left'
        >
          {!imageLoaded && (
            <div className='absolute inset-0 bg-[#7F7B82]/40 dark:bg-[#E5D0CC]/20 animate-pulse' />
          )}
          <img
            src={media.thumbnail}
            alt={`${projectName} preview`}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            className={`w-full h-full object-cover object-top transition-all duration-300 group-hover:scale-105 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <span className='absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#172121]/85 text-[#E5D0CC] text-[10px] font-semibold backdrop-blur-xs border border-[#BFACB5]/30'>
            {hasDemo ? (
              <FiPlayCircle size={12} className='text-[#2DD4BF]' />
            ) : (
              <FiMaximize2 size={11} className='text-[#2DD4BF]' />
            )}
            <span>
              {hasDemo
                ? `Demo${mediaCount > 1 ? ` · ${mediaCount}` : ''}`
                : mediaCount > 1
                ? `${mediaCount} Shots`
                : 'View'}
            </span>
          </span>
        </button>
      )}

      <p className='text-xs line-clamp-3 text-[#172121]/75 dark:text-white/60 mb-3'>
        {description}
      </p>

      <div className="mb-3 flex flex-wrap gap-2">
        {tech.map((techs, index) => (
          <button
            key={index}
            type="button"
            onClick={() => playSFX('press')}
            className={`${
              index >= 3 ? 'hidden sm:inline-flex' : 'inline-flex'
            } border border-[#BFACB5] dark:border-[#BFACB5]/40 py-1 px-2 text-xs rounded whitespace-nowrap hover:bg-[#BFACB5]/10 cursor-default`}
          >
            {techs}
          </button>
        ))}
        {tech.length > 3 && (
          <span className="sm:hidden border border-[#BFACB5]/60 dark:border-[#BFACB5]/30 py-1 px-2 text-xs rounded text-[#172121]/70 dark:text-[#E5D0CC]/70">
            +{tech.length - 3}
          </span>
        )}
      </div>

      <div className='flex justify-between items-center text-[#7F7B82] dark:text-[#BFACB5] mt-auto gap-x-4'>
        {hasLive ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSFX('open')}
            className='underline cursor-pointer text-sm py-1.5 px-2 -ml-2 text-[#7F7B82] dark:text-[#E5D0CC]/80 hover:text-[#BFACB5] dark:hover:text-[#BFACB5]'
          >
            Live
          </a>
        ) : hasDemo ? (
          <button
            type="button"
            onClick={handlePreview}
            className='inline-flex items-center gap-1 underline cursor-pointer text-sm py-1.5 px-2 -ml-2 text-[#0F766E] dark:text-[#2DD4BF] hover:opacity-80'
          >
            <FiPlayCircle size={14} />
            <span>Demo</span>
          </button>
        ) : (
          <Link
            to={link || '/not-available'}
            onClick={() => playSFX('open')}
            className='underline cursor-pointer text-sm py-1.5 px-2 -ml-2 text-[#7F7B82] dark:text-[#E5D0CC]/80 hover:text-[#BFACB5] dark:hover:text-[#BFACB5]'
          >
            Live
          </Link>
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
