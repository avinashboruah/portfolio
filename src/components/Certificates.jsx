import CertificatesCard from './CertificatesCard'
import CertificatesCardSkeleton from './CertificatesCardSkeleton'
import CarouselWrapper from './CarouselWrapper'
import { CertificateData } from '../data/CertificateData'
import { useState, useEffect } from 'react'

let hasLoadedCertificates = false;

function Certificates() {
  const [loading, setLoading] = useState(() => !hasLoadedCertificates)

  useEffect(() => {
    if (hasLoadedCertificates) return;

    const timer = setTimeout(() => {
      hasLoadedCertificates = true;
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [])

  // Loading state
  if (loading) {
    return (
      <div className='w-full flex flex-col gap-y-4 my-6'>
        <div className='mx-auto px-4'>
          <h1 className='font-press text-[#0F766E] dark:text-[#2DD4BF] text-center text-sm sm:text-base'>Certificates and Courses</h1>
        </div>
        <CarouselWrapper itemCount={3} label='certificates'>
          <CertificatesCardSkeleton />
          <CertificatesCardSkeleton />
          <CertificatesCardSkeleton />
        </CarouselWrapper>
      </div>
    )
  }

  return (
    <div className='w-full flex flex-col gap-y-4 my-6'>
      <div className='mx-auto px-4'>
        <h1 className='font-press text-[#0F766E] dark:text-[#2DD4BF] text-center text-sm sm:text-base'>Certificates and Courses</h1>
      </div>
      <CarouselWrapper itemCount={CertificateData.length} label='certificates'>
        {CertificateData.map((Certificate) => (
          <CertificatesCard
            key={Certificate.id}
            Title={Certificate.Title}
            Image={Certificate.Image}
            description={Certificate.description}
            link={Certificate.link}
          />
        ))}
      </CarouselWrapper>
    </div>
  )
}

export default Certificates