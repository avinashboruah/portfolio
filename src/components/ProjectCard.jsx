import { useState } from "react";
import { FaGithub } from "react-icons/fa6";
import {
  FiPlayCircle,
  FiMaximize2,
  FiTerminal,
  FiCpu,
  FiActivity,
  FiLayers,
  FiCode,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import { useSound } from "../context/SoundContext";

const PROJECT_FALLBACK_VISUALS = {
  backkit: {
    category: "BACKEND TOOLKIT",
    tag: "CLI · API",
    Icon: FiTerminal,
    nodes: ["Init", "Auth & DB", "REST API"],
    caption: "$ npx backkit init --stack=node",
  },
  "business-ai-chatbot": {
    category: "AI / RAG ENGINE",
    tag: "MULTI-TENANT",
    Icon: FiCpu,
    nodes: ["Widget", "RAG Index", "LLM Reply"],
    caption: "POST /api/chat -> Isolated Tenant KB",
  },
  "genetic-algorithm-and-ml": {
    category: "ML RESEARCH",
    tag: "EVOLUTIONARY ML",
    Icon: FiActivity,
    nodes: ["Population", "Selection", "ML Eval"],
    caption: "Fitness Convergence Optimization",
  },
  "recipe-app": {
    category: "FRONTEND APP",
    tag: "UI · SEARCH",
    Icon: FiLayers,
    nodes: ["Search", "Ingredients", "Steps"],
    caption: "Interactive Recipe Discovery",
  },
  "rps-duel": {
    category: "BROWSER GAME",
    tag: "INTERACTIVE",
    Icon: FiCode,
    nodes: ["Move", "Matchup", "Score"],
    caption: "Real-Time Round State Logic",
  },
  "currency-converter": {
    category: "UTILITY APP",
    tag: "EXCHANGE RATES",
    Icon: FiCode,
    nodes: ["Amount", "Live Rate", "Convert"],
    caption: "Instant Multi-Currency Calculator",
  },
};

function getFallbackVisual(projectName, tech) {
  const key = projectName?.toLowerCase() || "";
  if (PROJECT_FALLBACK_VISUALS[key]) {
    return PROJECT_FALLBACK_VISUALS[key];
  }
  const defaultNodes = tech?.slice(0, 3);
  return {
    category: "PROJECT ARCHITECTURE",
    tag: tech?.[0] || "CODE",
    Icon: FiCode,
    nodes: defaultNodes?.length ? defaultNodes : ["Source", "Logic", "Build"],
    caption: projectName,
  };
}

function ProjectCard({ projectName, description, link, github, tech, media, onPreview }) {
  const { playSFX } = useSound();
  const [imageLoaded, setImageLoaded] = useState(false);

  const hasMedia = Boolean(media?.thumbnail || media?.demo || media?.images?.length);
  const hasLive = Boolean(link && link !== '/not-available');
  const hasDemo = Boolean(media?.demo);
  const mediaCount = (media?.images?.length || 0) + (media?.demo ? 1 : 0);
  const fallbackVisual = !media?.thumbnail ? getFallbackVisual(projectName, tech) : null;
  const FallbackIcon = fallbackVisual?.Icon || FiCode;

  const handlePreview = () => {
    if (!hasMedia || !onPreview) return;
    playSFX('open');
    onPreview();
  };

  return (
    <div className='w-full sm:w-[calc((100%-16px)/2)] min-h-[270px] shrink-0 snap-start border border-[#BFACB5] dark:border-[#BFACB5]/40 text-[#172121] dark:text-[#E5D0CC] p-4 flex flex-col rounded-sm hover:border-[#0F766E]/60 dark:hover:border-[#2DD4BF]/50 hover:shadow-md transition-all duration-300'>

      <h1 className='font-bold text-sm font-press mb-2 break-words'>{projectName}</h1>

      {media?.thumbnail ? (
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
      ) : (
        <div
          aria-hidden="true"
          style={{
            backgroundImage:
              'radial-gradient(rgba(45, 212, 191, 0.14) 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}
          className='relative w-full h-44 sm:h-52 lg:h-60 mb-3 overflow-hidden rounded border border-[#BFACB5]/40 dark:border-[#BFACB5]/30 bg-[#172121] text-[#E5D0CC] p-3.5 sm:p-4 flex flex-col justify-between select-none'
        >
          {/* Top Bar */}
          <div className='flex items-center justify-between gap-2'>
            <span className='inline-flex items-center gap-1.5 text-[10px] font-mono tracking-wider text-[#2DD4BF]'>
              <FallbackIcon size={12} className='shrink-0' />
              <span>{fallbackVisual.category}</span>
            </span>
            <span className='px-2 py-0.5 rounded text-[10px] font-mono bg-[#2DD4BF]/10 text-[#2DD4BF] border border-[#2DD4BF]/25'>
              {fallbackVisual.tag}
            </span>
          </div>

          {/* Center Pipeline Visual */}
          <div className='flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap my-auto'>
            {fallbackVisual.nodes.map((node, idx) => (
              <div key={node} className='flex items-center gap-1.5 sm:gap-2'>
                <span className='px-2.5 py-1 rounded-sm text-[11px] font-mono font-semibold bg-[#444554]/55 text-[#E5D0CC] border border-[#BFACB5]/30 shadow-xs'>
                  {node}
                </span>
                {idx < fallbackVisual.nodes.length - 1 && (
                  <span className='text-[#2DD4BF] text-xs font-mono'>&rarr;</span>
                )}
              </div>
            ))}
          </div>

          {/* Bottom Signature */}
          <div className='flex items-center justify-between gap-2 pt-2 border-t border-[#BFACB5]/20'>
            <span className='text-[11px] font-mono text-[#E5D0CC]/75 truncate'>
              {fallbackVisual.caption}
            </span>
          </div>
        </div>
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
