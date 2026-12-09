import CertificatesCard from './CertificatesCard'
import CertificatesCardSkeleton from './CertificatesCardSkeleton'
import CarouselWrapper from './CarouselWrapper'
import ProjectMediaModal from './ProjectMediaModal'
import { CertificateData } from '../data/CertificateData'
import { useState, useEffect } from 'react'

let hasLoadedCertificates = false;

function Certificates() {
  const [loading, setLoading] = useState(() => !hasLoadedCertificates)
  const [previewCertificateIndex, setPreviewCertificateIndex] = useState(null)

  useEffect(() => {
    if (hasLoadedCertificates) return;

    const timer = setTimeout(() => {
      hasLoadedCertificates = true;
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [])

  const certificatePreviewProject =
    previewCertificateIndex !== null
      ? {
          projectName: 'Certificates & Badges',
          media: {
            initialIndex: previewCertificateIndex,
            images: CertificateData.map((cert) => ({
              src: cert.Image,
              label: cert.Title,
            })),
          },
        }
      : null;

  // Loading state
  if (loading) {
    return (
      <section id='certificates' className='w-full flex flex-col gap-y-4 my-6 scroll-mt-20'>
        <div className='mx-auto px-4'>
          <h1 className='font-press text-[#0F766E] dark:text-[#2DD4BF] text-center text-sm sm:text-base'>Certificates &amp; Badges</h1>
        </div>
        <CarouselWrapper itemCount={2} label='certificates'>
          <CertificatesCardSkeleton />
          <CertificatesCardSkeleton />
        </CarouselWrapper>
      </section>
    )
  }

  return (
    <section id='certificates' className='w-full flex flex-col gap-y-4 my-6 scroll-mt-20'>
      <div className='mx-auto px-4'>
        <h1 className='font-press text-[#0F766E] dark:text-[#2DD4BF] text-center text-sm sm:text-base'>Certificates &amp; Badges</h1>
      </div>
      <CarouselWrapper
        itemCount={CertificateData.length}
        label='certificates'
        loop
        autoScroll
        paused={previewCertificateIndex !== null}
      >
        {CertificateData.map((Certificate, index) => (
          <CertificatesCard
            key={Certificate.id}
            Title={Certificate.Title}
            Image={Certificate.Image}
            isBadge={Certificate.isBadge}
            description={Certificate.description}
            link={Certificate.link}
            onPreview={() => setPreviewCertificateIndex(index)}
          />
        ))}
      </CarouselWrapper>

      {certificatePreviewProject && (
        <ProjectMediaModal
          project={certificatePreviewProject}
          onClose={() => setPreviewCertificateIndex(null)}
        />
      )}
    </section>
  )
}

export default Certificates
