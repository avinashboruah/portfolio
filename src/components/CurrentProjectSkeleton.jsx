function CurrentProjectSkeleton() {
  return (
    <section className='w-full flex flex-col gap-y-3'>
      {/* Section Header */}
      <div className='mx-auto px-4'>
        <h1 className='font-press text-[#0F766E] dark:text-[#2DD4BF] text-center text-sm sm:text-base'>
          CURRENT PROJECT
        </h1>
      </div>

      {/* Spotlight Card Skeleton */}
      <div className='w-full max-w-7xl mx-auto px-4 sm:px-6'>
        <div className='border border-[#BFACB5] dark:border-[#BFACB5]/40 rounded-sm p-5 sm:p-8 lg:p-10 bg-[#E5D0CC]/20 dark:bg-[#444554]/30 backdrop-blur-md animate-pulse'>
          {/* Header Row Skeleton */}
          <div className='flex items-center justify-between gap-3 mb-5 flex-wrap'>
            <div className='h-6 w-36 rounded-full bg-[#7F7B82]/50 dark:bg-[#E5D0CC]/30'></div>
            <div className='hidden sm:block h-4 w-48 rounded bg-[#7F7B82]/50 dark:bg-[#E5D0CC]/30'></div>
          </div>

          {/* Two-Column Skeleton */}
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center'>
            {/* Left Details Skeleton */}
            <div className='lg:col-span-6 flex flex-col'>
              <div className='space-y-2.5 mb-4'>
                <div className='h-8 sm:h-10 w-48 rounded bg-[#7F7B82]/60 dark:bg-[#E5D0CC]/40'></div>
                <div className='h-4 w-72 max-w-full rounded bg-[#7F7B82]/40 dark:bg-[#E5D0CC]/25'></div>
              </div>

              <div className='space-y-2 mb-5'>
                <div className='h-3.5 w-full rounded bg-[#7F7B82]/45 dark:bg-[#E5D0CC]/25'></div>
                <div className='h-3.5 w-11/12 rounded bg-[#7F7B82]/45 dark:bg-[#E5D0CC]/25'></div>
                <div className='h-3.5 w-4/5 rounded bg-[#7F7B82]/45 dark:bg-[#E5D0CC]/25'></div>
              </div>

              {/* Tech Stack Skeleton */}
              <div className='flex flex-wrap gap-2 mb-6'>
                <div className='h-7 w-20 rounded bg-[#7F7B82]/40 dark:bg-[#E5D0CC]/25'></div>
                <div className='h-7 w-24 rounded bg-[#7F7B82]/40 dark:bg-[#E5D0CC]/25'></div>
                <div className='h-7 w-28 rounded bg-[#7F7B82]/40 dark:bg-[#E5D0CC]/25'></div>
                <div className='hidden sm:block h-7 w-24 rounded bg-[#7F7B82]/40 dark:bg-[#E5D0CC]/25'></div>
              </div>

              {/* Action Buttons Skeleton */}
              <div className='flex items-center gap-3 sm:gap-4'>
                <div className='h-10 w-48 rounded bg-[#7F7B82]/55 dark:bg-[#E5D0CC]/35'></div>
                <div className='h-10 w-10 rounded bg-[#7F7B82]/45 dark:bg-[#E5D0CC]/30'></div>
              </div>
            </div>

            {/* Right Image Skeleton */}
            <div className='lg:col-span-6 w-full order-first lg:order-last'>
              <div className='w-full aspect-video rounded-sm bg-[#7F7B82]/40 dark:bg-[#E5D0CC]/20'></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CurrentProjectSkeleton;
