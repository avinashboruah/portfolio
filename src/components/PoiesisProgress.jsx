import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaGithub } from 'react-icons/fa6';
import {
  FiArrowLeft,
  FiMic,
  FiCpu,
  FiShield,
  FiLayers,
  FiCheckCircle,
  FiClock,
  FiCircle,
} from 'react-icons/fi';
import { useSound } from '../context/SoundContext';
import { currentProject } from '../data/ProjectData';

function PoiesisProgress() {
  const { playSFX } = useSound();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const architecturePillars = [
    {
      title: 'Voice & Interaction Pipeline',
      icon: FiMic,
      description:
        'Sub-second turn-taking and hands-free speakerphone operation using asynchronous buffered audio.',
      highlights: [
        'Silero VAD with adaptive pre-speech buffer & barge-in support',
        'WebRTC AEC3 acoustic echo cancellation',
        'STT provider abstraction (Deepgram, Whisper, Moonshine, local)',
      ],
    },
    {
      title: 'Multi-Agent Hierarchy',
      icon: FiCpu,
      description:
        'Fast classification paired with high-level objective planning, preventing monolithic model sprawl.',
      highlights: [
        'Laya: Sub-50ms System-1 intent classifier & fast router',
        'Kairo: Executive supervisor (decompose, plan, delegate, verify)',
        'Kooki: Personal operations (tasks, calendar, reminders, email)',
      ],
    },
    {
      title: 'Local-First Sovereignty & Policy',
      icon: FiShield,
      description:
        'Deterministic execution with user-controlled boundaries. Personal data stays on your machine.',
      highlights: [
        'Agents reason; tools execute deterministically',
        'Multi-layer SQLite episodic memory & vector embeddings',
        'Strict policy gates requiring explicit approval for high-risk actions',
      ],
    },
  ];

  const roadmapSections = [
    {
      stage: 'Current Focus — V1.1 Foundations',
      status: 'Active Development',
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

  const nonNegotiables = [
    'Agents reason; tools execute deterministically.',
    'Kairo delegates; specialized agents perform their own domains.',
    'Personal memory belongs exclusively to the user and stays local.',
    'No random proactivity: autonomous actions must be grounded in real goals.',
    'High-risk actions always require explicit user authorization.',
  ];

  return (
    <div className='min-h-screen py-8 px-4 max-w-4xl mx-auto text-[#172121] dark:text-[#E5D0CC]'>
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

        <p className='text-sm sm:text-base text-[#172121]/80 dark:text-[#E5D0CC]/80 leading-relaxed max-w-2xl'>
          Poiesis is a personal AI execution system designed to turn spoken thoughts into
          deterministic actions without breaking your workflow. Built around a fast voice loop,
          specialized agent delegation, and zero-compromise local data sovereignty.
        </p>

        {/* Mental Model Banner */}
        <div className='mt-6 p-4 rounded-sm bg-[#E5D0CC]/30 dark:bg-[#444554]/40 border border-[#BFACB5]/40 text-xs font-mono'>
          <span className='text-[#0F766E] dark:text-[#2DD4BF] font-semibold'>Mental Model: </span>
          <span>Think → Decide → Delegate → Execute → Verify → Remember → Act again</span>
        </div>
      </div>

      {/* Core Architectural Pillars */}
      <div className='py-6 space-y-4'>
        <h2 className='text-base sm:text-lg font-bold font-press text-[#0F766E] dark:text-[#2DD4BF]'>
          SYSTEM ARCHITECTURE
        </h2>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          {architecturePillars.map((pillar, idx) => (
            <div
              key={idx}
              className='p-5 rounded-sm border border-[#BFACB5] dark:border-[#BFACB5]/40 bg-[#E5D0CC]/15 dark:bg-[#444554]/30 backdrop-blur-sm space-y-3'
            >
              <div className='flex items-center gap-2.5 text-[#0F766E] dark:text-[#2DD4BF]'>
                <pillar.icon size={20} />
                <h3 className='font-bold text-sm'>{pillar.title}</h3>
              </div>
              <p className='text-xs text-[#172121]/80 dark:text-[#E5D0CC]/80 leading-relaxed'>
                {pillar.description}
              </p>
              <ul className='space-y-1.5 pt-2 border-t border-[#BFACB5]/20'>
                {pillar.highlights.map((item, hIdx) => (
                  <li
                    key={hIdx}
                    className='text-[11px] text-[#172121]/70 dark:text-[#E5D0CC]/70 flex items-start gap-1.5'
                  >
                    <span className='text-[#0F766E] dark:text-[#2DD4BF] mt-0.5'>•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Live Roadmap & Progress Tracker */}
      <div className='py-8 space-y-6'>
        <div className='space-y-1'>
          <h2 className='text-base sm:text-lg font-bold font-press text-[#0F766E] dark:text-[#2DD4BF]'>
            DEVELOPMENT ROADMAP
          </h2>
          <p className='text-xs text-[#172121]/60 dark:text-[#E5D0CC]/60'>
            Live progress across engineering milestones from core foundation to full runtime.
          </p>
        </div>

        <div className='space-y-6'>
          {roadmapSections.map((sec, idx) => (
            <div
              key={idx}
              className='p-4 sm:p-6 rounded-sm border border-[#BFACB5] dark:border-[#BFACB5]/40 bg-[#E5D0CC]/20 dark:bg-[#444554]/30 space-y-4'
            >
              <div className='flex items-center justify-between gap-3 flex-wrap border-b border-[#BFACB5]/30 pb-3'>
                <h3 className='font-bold text-xs sm:text-base font-press leading-relaxed'>{sec.stage}</h3>
                <span
                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${sec.badgeClass}`}
                >
                  {sec.status}
                </span>
              </div>

              <div className='space-y-2.5'>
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
          ))}
        </div>
      </div>

      {/* Non-Negotiable Boundaries */}
      <div className='py-6 space-y-4'>
        <h2 className='text-sm sm:text-lg font-bold font-press text-[#0F766E] dark:text-[#2DD4BF] flex items-start sm:items-center gap-2 leading-relaxed'>
          <FiLayers size={18} className='shrink-0 mt-0.5 sm:mt-0' />
          <span>NON-NEGOTIABLE ARCHITECTURAL BOUNDARIES</span>
        </h2>

        <div className='p-4 sm:p-6 rounded-sm border border-[#BFACB5] dark:border-[#BFACB5]/40 bg-[#E5D0CC]/15 dark:bg-[#444554]/30 space-y-3'>
          {nonNegotiables.map((rule, idx) => (
            <div key={idx} className='flex items-start gap-3 text-xs sm:text-sm'>
              <span className='font-mono text-[#0F766E] dark:text-[#2DD4BF] font-bold shrink-0'>0{idx + 1}.</span>
              <p className='text-[#172121]/80 dark:text-[#E5D0CC]/80 leading-relaxed'>{rule}</p>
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
    </div>
  );
}

export default PoiesisProgress;
