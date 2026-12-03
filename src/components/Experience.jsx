import { useState } from 'react';
import { FiBriefcase, FiCalendar, FiMaximize2 } from 'react-icons/fi';
import { ExperienceData } from '../data/ExperienceData';
import { useSound } from '../context/SoundContext';
import ProjectMediaModal from './ProjectMediaModal';

function Experience() {
  const { playSFX } = useSound();
  const [previewIndex, setPreviewIndex] = useState(null);

  const previewModalData =
    previewIndex !== null
      ? {
          projectName: 'Internship Certificates',
          media: {
            initialIndex: previewIndex,
            images: ExperienceData.map((exp) => ({
              src: exp.certificateImage,
              label: `${exp.role} — ${exp.company}`,
            })),
          },
        }
      : null;

  return (
    <section id='experience' className='w-full flex flex-col gap-y-6 my-10 scroll-mt-20'>
      {/* Section Header */}
      <div className='mx-auto px-4'>
        <h1 className='font-press text-[#0F766E] dark:text-[#2DD4BF] text-center text-sm sm:text-base'>
          EXPERIENCE
        </h1>
      </div>

      {/* Vertical Internship Timeline */}
      <div className='w-full max-w-7xl mx-auto px-4 sm:px-6'>
        <div className='relative pl-7 sm:pl-10 space-y-6'>
          {/* Timeline Rail */}
          <div
            aria-hidden='true'
            className='absolute left-[9px] sm:left-[13px] top-3 bottom-3 w-0.5 bg-gradient-to-b from-[#0F766E] via-[#BFACB5]/50 to-[#BFACB5]/15 dark:from-[#2DD4BF] dark:via-[#BFACB5]/40 dark:to-[#BFACB5]/10'
          />

          {ExperienceData.map((exp, idx) => (
            <div key={exp.id} className='relative'>
              {/* Timeline Node */}
              <span
                aria-hidden='true'
                className={`absolute -left-7 sm:-left-10 top-3 flex items-center justify-center w-5 h-5 sm:w-7 sm:h-7 rounded-full border-2 bg-[#E5D0CC] dark:bg-[#172121] ${
                  idx === 0
                    ? 'border-[#0F766E] dark:border-[#2DD4BF] shadow-sm'
                    : 'border-[#BFACB5]/70 dark:border-[#BFACB5]/40'
                }`}
              >
                <span
                  className={`inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 ${
                    idx === 0
                      ? 'bg-[#0F766E] dark:bg-[#2DD4BF]'
                      : 'bg-[#BFACB5]/80 dark:bg-[#BFACB5]/50'
                  }`}
                />
              </span>

              {/* Experience Card: Role + Certificate */}
              <div className='p-4 sm:p-6 rounded-sm border border-[#BFACB5] dark:border-[#BFACB5]/40 bg-[#E5D0CC]/20 dark:bg-[#444554]/30 backdrop-blur-sm hover:border-[#0F766E]/60 dark:hover:border-[#2DD4BF]/50 hover:shadow-md transition-all duration-300'>
                <div className='flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6'>
                  {/* Left: Role, Company, Period, Actions */}
                  <div className='flex-1 min-w-0 space-y-3'>
                    <div className='space-y-1.5'>
                      <h2 className='font-bold text-sm sm:text-base font-press text-[#172121] dark:text-[#E5D0CC] leading-relaxed'>
                        {exp.role}
                      </h2>
                      <p className='text-xs sm:text-sm font-semibold text-[#0F766E] dark:text-[#2DD4BF] flex items-center gap-1.5'>
                        <FiBriefcase size={14} className='shrink-0' />
                        <span>{exp.company}</span>
                      </p>
                    </div>

                    <div>
                      <span className='inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-mono px-2.5 py-1 rounded-full border border-[#BFACB5]/50 dark:border-[#BFACB5]/30 bg-[#BFACB5]/15 dark:bg-[#172121]/40 text-[#172121]/80 dark:text-[#E5D0CC]/80 whitespace-nowrap'>
                        <FiCalendar size={12} className='shrink-0' />
                        <span>{exp.period}</span>
                      </span>
                    </div>
                  </div>

                  {/* Right: Certificate Preview */}
                  <button
                    type='button'
                    onClick={() => {
                      playSFX('open');
                      setPreviewIndex(idx);
                    }}
                    aria-label={`View ${exp.company} internship certificate`}
                    className='group relative w-full md:w-64 lg:w-72 h-44 md:h-40 shrink-0 rounded-sm overflow-hidden border border-[#BFACB5]/50 dark:border-[#BFACB5]/40 bg-[#172121]/10 dark:bg-[#172121]/40 cursor-pointer text-left'
                  >
                    <img
                      src={exp.certificateImage}
                      alt={`${exp.company} — ${exp.role} certificate`}
                      loading='lazy'
                      className='w-full h-full object-cover transition-transform duration-300 group-hover:scale-105'
                    />
                    <span className='absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#172121]/85 text-[#E5D0CC] text-[10px] font-semibold backdrop-blur-xs border border-[#BFACB5]/30 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity'>
                      <FiMaximize2 size={11} className='text-[#2DD4BF]' />
                      <span>View</span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {previewModalData && (
        <ProjectMediaModal
          project={previewModalData}
          onClose={() => setPreviewIndex(null)}
        />
      )}
    </section>
  );
}

export default Experience;
