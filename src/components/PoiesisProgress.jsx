import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaGithub } from 'react-icons/fa6';
import {
  FiArrowLeft,
  FiCheckCircle,
  FiClock,
  FiCircle,
  FiPlayCircle,
  FiImage,
} from 'react-icons/fi';
import { useSound } from '../context/SoundContext';
import { currentProject } from '../data/ProjectData';
import ProjectMediaModal from './ProjectMediaModal';

function PoiesisProgress() {
  const { playSFX } = useSound();
  const [previewData, setPreviewData] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const galleryItems = currentProject.gallery || [];
  const isVideoDemo =
    currentProject.demoMedia &&
    /\.(mp4|webm|ogg)$/i.test(currentProject.demoMedia);

  const openImageModal = (title, items) => {
    if (!items || items.length === 0) return;
    playSFX('open');
    setPreviewData({
      projectName: title,
      github: currentProject.github,
      media: {
        images: items,
      },
    });
  };

  const roadmapSections = [
    {
      stage: 'Current Focus — V1.1 Foundations',
      status: 'Active Development',
      isActive: true,
      badgeClass: 'bg-[#0F766E]/15 text-[#0F766E] dark:text-[#2DD4BF] border-[#0F766E]/30',
      items: [
        {
          name: 'Asynchronous ring-buffered audio capture & device management',
          status: 'completed',
        },
        {
          name: 'Silero VAD integration with speech start/end & barge-in detection',
          status: 'completed',
        },
        {
          name: 'Laya fast System-1 routing & intent classification layer',
          status: 'in_progress',
        },
        {
          name: 'Kairo executive manager objective engine & planning loop',
          status: 'in_progress',
        },
        {
          name: 'Kooki organizer agent (tasks, calendar, routines, reminders)',
          status: 'in_progress',
        },
        {
          name: 'Local SQLite episodic and semantic context store',
          status: 'in_progress',
        },
        {
          name: 'Deterministic execution policy & approval barriers',
          status: 'planned',
        },
      ],
    },
    {
      stage: 'Upcoming Targets — V1.2 Specialization',
      status: 'Target Architecture',
      badgeClass: 'bg-[#BFACB5]/20 text-[#172121] dark:text-[#E5D0CC] border-[#BFACB5]/40',
      items: [
        {
          name: 'Researcher & Coder specialist agent delegation',
          status: 'planned',
        },
        {
          name: 'Model Context Protocol (MCP) external server tools',
          status: 'planned',
        },
        {
          name: 'Dynamic capability registry for plug-and-play agents',
          status: 'planned',
        },
        {
          name: 'Autonomous agent verification & replanning loop',
          status: 'planned',
        },
      ],
    },
    {
      stage: 'Long-Term System Target — V2.0 Ecosystem',
      status: 'Architectural Vision',
      badgeClass: 'bg-[#444554]/30 text-[#172121]/70 dark:text-[#E5D0CC]/70 border-[#444554]/50',
      items: [
        {
          name: 'Hexagonal HUD desktop runtime & ambient control center',
          status: 'planned',
        },
        {
          name: 'Goal & deadline-aware proactive event scheduler',
          status: 'planned',
        },
        {
          name: 'Multi-device sync with zero personal data transmission to cloud',
          status: 'planned',
        },
      ],
    },
  ];

  return (
    <div className='min-h-screen py-8 px-4 sm:px-6 max-w-7xl mx-auto text-[#172121] dark:text-[#E5D0CC]'>
      {/* Top Navigation */}
      <div className='flex items-center justify-between pb-6 sm:pb-8 border-b border-[#BFACB5]/30 gap-3'>
        <Link
          to='/'
          onClick={() => playSFX('toggle-off')}
          className='inline-flex items-center gap-2 py-2 pr-2 text-xs sm:text-sm font-semibold hover:text-[#0F766E] dark:hover:text-[#2DD4BF] active:scale-95 transition-all cursor-pointer'
        >
          <FiArrowLeft size={16} className='shrink-0' />
          <span>Back to Portfolio</span>
        </Link>

        <a
          href={currentProject.github}
          target='_blank'
          rel='noopener noreferrer'
          onClick={() => playSFX('open')}
          className='inline-flex items-center gap-2 px-3.5 py-2 rounded text-xs font-semibold border border-[#BFACB5] dark:border-[#BFACB5]/40 hover:bg-[#BFACB5]/20 dark:hover:bg-[#444554] active:scale-95 transition-all cursor-pointer shrink-0'
        >
          <FaGithub size={14} />
          <span>Repository</span>
        </a>
      </div>

      {/* Hero Section */}
      <div className='py-8 sm:py-10 space-y-4 text-center sm:text-left'>
        <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#0F766E]/10 dark:bg-[#2DD4BF]/15 text-[#0F766E] dark:text-[#2DD4BF] border border-[#0F766E]/30 dark:border-[#2DD4BF]/40'>
          <span className='relative flex h-2 w-2'>
            <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0F766E] dark:bg-[#2DD4BF] opacity-75'></span>
            <span className='relative inline-flex rounded-full h-2 w-2 bg-[#0F766E] dark:bg-[#2DD4BF]'></span>
          </span>
          <span>{currentProject.status}</span>
        </div>

        <h1 className='text-2xl sm:text-4xl font-bold font-press text-[#172121] dark:text-[#E5D0CC]'>
          {currentProject.name}
        </h1>

        <p className='text-sm sm:text-base font-semibold text-[#0F766E] dark:text-[#2DD4BF]'>
          {currentProject.tagline}
        </p>

        <p className='text-sm sm:text-base text-[#172121]/80 dark:text-[#E5D0CC]/80 leading-relaxed w-full'>
          Poiesis is a personal AI execution system designed to turn spoken thoughts into deterministic actions without breaking your workflow. Built around a fast voice loop, specialized agent delegation, and zero-compromise local data sovereignty.
        </p>
      </div>

      {/* Demo & Visuals Section */}
      <div className='py-6 space-y-4'>
        <h2 className='text-base sm:text-lg font-bold font-press text-[#0F766E] dark:text-[#2DD4BF]'>
          DEMO &amp; VISUALS
        </h2>

        <div className='grid grid-cols-1 lg:grid-cols-12 gap-5'>
          {/* Demo Space */}
          <div className='lg:col-span-7'>
            <div
              className={`relative w-full aspect-video rounded-sm overflow-hidden border flex items-center justify-center ${
                currentProject.demoMedia
                  ? 'border-[#BFACB5]/50 dark:border-[#BFACB5]/40 bg-[#172121]/60 shadow-md'
                  : 'border-dashed border-[#BFACB5]/60 dark:border-[#BFACB5]/40 bg-[#BFACB5]/10 dark:bg-[#172121]/40'
              }`}
            >
              {currentProject.demoMedia ? (
                isVideoDemo ? (
                  <video
                    src={currentProject.demoMedia}
                    controls
                    playsInline
                    muted
                    className='w-full h-full object-contain'
                  />
                ) : (
                  <img
                    src={currentProject.demoMedia}
                    alt={`${currentProject.name} walkthrough demo`}
                    className='w-full h-full object-cover'
                  />
                )
              ) : (
                <div className='flex flex-col items-center justify-center gap-2.5 p-6 text-center'>
                  <div className='p-4 rounded-full bg-[#0F766E]/10 dark:bg-[#2DD4BF]/10 border border-[#0F766E]/25 dark:border-[#2DD4BF]/25 text-[#0F766E] dark:text-[#2DD4BF]'>
                    <FiPlayCircle size={28} />
                  </div>
                  <span className='text-sm font-mono font-semibold text-[#172121]/80 dark:text-[#E5D0CC]/80'>
                    Poiesis Demo Walkthrough
                  </span>
                  <span className='text-xs text-[#172121]/50 dark:text-[#E5D0CC]/50 max-w-sm'>
                    Dedicated space for video or animated demo showcase
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Screenshots / Additional Images Space */}
          <div className='lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4'>
            {galleryItems.map((img, idx) => (
              <button
                key={idx}
                type='button'
                onClick={() => openImageModal(`${currentProject.name} — ${img.label}`, galleryItems)}
                className='group relative w-full aspect-video rounded-sm overflow-hidden border border-[#BFACB5]/50 dark:border-[#BFACB5]/40 bg-[#172121]/40 cursor-pointer text-left shadow-sm hover:border-[#0F766E]/70 dark:hover:border-[#2DD4BF]/60 transition-all'
              >
                <img
                  src={img.src}
                  alt={img.label}
                  className='w-full h-full object-cover transition-transform duration-300 group-hover:scale-105'
                />
                <span className='absolute bottom-2 left-2 px-2 py-0.5 rounded bg-[#172121]/85 text-[#E5D0CC] text-[11px] font-semibold border border-[#BFACB5]/30'>
                  {img.label}
                </span>
              </button>
            ))}

            {/* Space for additional screenshot */}
            <div className='relative w-full aspect-video rounded-sm overflow-hidden border border-dashed border-[#BFACB5]/60 dark:border-[#BFACB5]/40 bg-[#BFACB5]/10 dark:bg-[#172121]/40 flex items-center justify-center'>
              <div className='flex flex-col items-center justify-center gap-2 p-4 text-center'>
                <div className='p-2.5 rounded-full bg-[#0F766E]/10 dark:bg-[#2DD4BF]/10 border border-[#0F766E]/25 dark:border-[#2DD4BF]/25 text-[#0F766E] dark:text-[#2DD4BF]'>
                  <FiImage size={20} />
                </div>
                <span className='text-xs font-mono font-semibold text-[#172121]/75 dark:text-[#E5D0CC]/75'>
                  More Screenshots
                </span>
                <span className='text-[11px] text-[#172121]/50 dark:text-[#E5D0CC]/50'>
                  Space reserved for additional UI &amp; voice flow captures
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* System Architecture Image Section */}
      <div className='py-6 space-y-4'>
        <h2 className='text-base sm:text-lg font-bold font-press text-[#0F766E] dark:text-[#2DD4BF]'>
          SYSTEM ARCHITECTURE
        </h2>

        <div
          className={`relative w-full rounded-sm overflow-hidden border flex items-center justify-center ${
            currentProject.architectureImage
              ? 'border-[#BFACB5]/50 dark:border-[#BFACB5]/40 bg-[#172121]/40 shadow-md'
              : 'min-h-[240px] sm:min-h-[340px] border-dashed border-[#BFACB5]/60 dark:border-[#BFACB5]/40 bg-[#BFACB5]/10 dark:bg-[#172121]/40'
          }`}
        >
          {currentProject.architectureImage ? (
            <button
              type='button'
              onClick={() =>
                openImageModal(`${currentProject.name} — System Architecture`, [
                  { src: currentProject.architectureImage, label: 'System Architecture' },
                ])
              }
              className='w-full cursor-pointer group'
            >
              <img
                src={currentProject.architectureImage}
                alt='Poiesis System Architecture'
                className='w-full max-h-[620px] object-contain mx-auto transition-transform duration-300 group-hover:scale-[1.01]'
              />
            </button>
          ) : (
            <div className='flex flex-col items-center justify-center gap-2.5 p-8 text-center'>
              <div className='p-4 rounded-full bg-[#0F766E]/10 dark:bg-[#2DD4BF]/10 border border-[#0F766E]/25 dark:border-[#2DD4BF]/25 text-[#0F766E] dark:text-[#2DD4BF]'>
                <FiImage size={28} />
              </div>
              <span className='text-sm font-mono font-semibold text-[#172121]/80 dark:text-[#E5D0CC]/80'>
                System Architecture Diagram
              </span>
              <span className='text-xs text-[#172121]/50 dark:text-[#E5D0CC]/50 max-w-md'>
                Space reserved for the Poiesis end-to-end architecture diagram
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Development Roadmap — Vertical Timeline */}
      <div className='py-8 space-y-6'>
        <div>
          <h2 className='text-base sm:text-lg font-bold font-press text-[#0F766E] dark:text-[#2DD4BF]'>
            DEVELOPMENT ROADMAP
          </h2>
        </div>

        <div className='relative pl-7 sm:pl-10 space-y-8'>
          {/* Vertical Timeline Rail */}
          <div
            aria-hidden='true'
            className='absolute left-[9px] sm:left-[13px] top-3 bottom-3 w-0.5 bg-gradient-to-b from-[#0F766E] via-[#BFACB5]/50 to-[#BFACB5]/15 dark:from-[#2DD4BF] dark:via-[#BFACB5]/40 dark:to-[#BFACB5]/10'
          />

          {roadmapSections.map((sec, idx) => (
            <div key={idx} className='relative'>
              {/* Timeline Node */}
              <span
                aria-hidden='true'
                className={`absolute -left-7 sm:-left-10 top-2.5 flex items-center justify-center w-5 h-5 sm:w-7 sm:h-7 rounded-full border-2 ${
                  sec.isActive
                    ? 'bg-[#E5D0CC] dark:bg-[#172121] border-[#0F766E] dark:border-[#2DD4BF] shadow-sm'
                    : 'bg-[#E5D0CC] dark:bg-[#172121] border-[#BFACB5]/60 dark:border-[#BFACB5]/40'
                }`}
              >
                {sec.isActive ? (
                  <>
                    <span className='animate-ping absolute inline-flex h-3 w-3 rounded-full bg-[#0F766E] dark:bg-[#2DD4BF] opacity-50' />
                    <span className='relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0F766E] dark:bg-[#2DD4BF]' />
                  </>
                ) : (
                  <span className='inline-flex rounded-full h-2 w-2 bg-[#BFACB5]/70 dark:bg-[#BFACB5]/50' />
                )}
              </span>

              {/* Stage Content Card */}
              <div
                className={`p-4 sm:p-6 rounded-sm border bg-[#E5D0CC]/20 dark:bg-[#444554]/30 space-y-4 transition-colors ${
                  sec.isActive
                    ? 'border-[#0F766E]/45 dark:border-[#2DD4BF]/40 shadow-sm'
                    : 'border-[#BFACB5]/70 dark:border-[#BFACB5]/30'
                }`}
              >
                <div className='flex items-center justify-between gap-3 flex-wrap border-b border-[#BFACB5]/30 pb-3'>
                  <h3 className='font-bold text-xs sm:text-base font-press leading-relaxed'>{sec.stage}</h3>
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${sec.badgeClass}`}
                  >
                    {sec.status}
                  </span>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5'>
                  {sec.items.map((item, itemIdx) => (
                    <div key={itemIdx} className='flex items-start gap-2.5 text-xs sm:text-sm'>
                      {item.status === 'completed' && (
                        <FiCheckCircle className='text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5' size={16} />
                      )}
                      {item.status === 'in_progress' && (
                        <FiClock className='text-amber-600 dark:text-amber-400 shrink-0 mt-0.5 animate-pulse' size={16} />
                      )}
                      {item.status === 'planned' && (
                        <FiCircle className='text-[#7F7B82] dark:text-[#BFACB5]/60 shrink-0 mt-0.5' size={16} />
                      )}
                      <span
                        className={`leading-relaxed ${
                          item.status === 'completed'
                            ? 'text-[#172121] dark:text-[#E5D0CC] font-medium'
                            : item.status === 'in_progress'
                            ? 'text-[#172121] dark:text-[#E5D0CC] font-semibold'
                            : 'text-[#172121]/50 dark:text-[#E5D0CC]/50'
                        }`}
                      >
                        {item.name}
                        {item.status === 'in_progress' && (
                          <span className='ml-2 text-[10px] px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 font-normal'>
                            Active
                          </span>
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className='py-8 sm:py-10 border-t border-[#BFACB5]/30 flex flex-col sm:flex-row items-center justify-between gap-4'>
        <Link
          to='/'
          onClick={() => playSFX('toggle-off')}
          className='inline-flex items-center gap-2 py-2 text-xs sm:text-sm font-semibold hover:text-[#0F766E] dark:hover:text-[#2DD4BF] active:scale-95 transition-all cursor-pointer'
        >
          <FiArrowLeft size={16} className='shrink-0' />
          <span>Back to Portfolio</span>
        </Link>

        <a
          href={currentProject.github}
          target='_blank'
          rel='noopener noreferrer'
          onClick={() => playSFX('open')}
          className='inline-flex items-center justify-center w-full sm:w-auto gap-2 px-5 py-2.5 bg-[#BFACB5] dark:bg-[#BFACB5] text-[#172121] rounded hover:bg-[#7F7B82] dark:hover:bg-[#7F7B82] transition-all sm:hover:scale-105 active:scale-95 font-semibold text-xs sm:text-sm cursor-pointer shadow-sm'
        >
          <FaGithub size={16} />
          <span>View on GitHub</span>
        </a>
      </div>

      {previewData && (
        <ProjectMediaModal
          project={previewData}
          onClose={() => setPreviewData(null)}
        />
      )}
    </div>
  );
}

export default PoiesisProgress;
