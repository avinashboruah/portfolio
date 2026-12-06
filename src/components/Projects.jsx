import ProjectCard from './ProjectCard'
import ProjectCardSkeleton from './ProjectCardSkeleton'
import ProjectMediaModal from './ProjectMediaModal'
import CarouselWrapper from './CarouselWrapper'
import { FullStackProjects, AIProjects } from '../data/ProjectData'
import { fetchAllProjects } from '../utils/fetchGitHubprojects'
import { useState, useEffect } from 'react'

let cachedProjectsState = null;

function Projects() {
  const [fullStackProjects, setFullStackProjects] = useState(
    () => cachedProjectsState?.fullStack || []
  )
  const [aiProjects, setAiProjects] = useState(
    () => cachedProjectsState?.ai || []
  )
  const [loading, setLoading] = useState(() => !cachedProjectsState)
  const [error, setError] = useState(null)
  const [previewProject, setPreviewProject] = useState(null)

  // Fetch projects from GitHub once per session (no repeat skeleton on route navigation)
  useEffect(() => {
    if (cachedProjectsState) return;

    let cancelled = false;
    async function loadProjects() {
      try {
        setLoading(true)
        const [fetchedFullStack, fetchedAI] = await Promise.all([
          fetchAllProjects(FullStackProjects),
          fetchAllProjects(AIProjects),
        ])
        await new Promise(resolve => (setTimeout(resolve, 1000)))
        if (cancelled) return;
        cachedProjectsState = { fullStack: fetchedFullStack, ai: fetchedAI };
        setFullStackProjects(fetchedFullStack)
        setAiProjects(fetchedAI)
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    loadProjects()
    return () => {
      cancelled = true;
    };
  }, [])

  const renderProjectCards = (items) =>
    items.map((project) => (
      <ProjectCard
        key={project.id}
        projectName={project.projectName}
        description={project.description}
        link={project.link}
        github={project.github}
        tech={project.tech}
        media={project.media}
        onPreview={() => setPreviewProject(project)}
      />
    ))

  // Loading state
  if (loading) {
    return (
      <section id='projects' className='w-full flex flex-col gap-y-4 scroll-mt-20'>
        <div className='mx-auto px-4'>
          <h1 className='font-press text-[#0F766E] dark:text-[#2DD4BF] text-center text-sm sm:text-base'>PROJECTS</h1>
        </div>
        <div className='flex flex-col gap-y-4'>
          <CarouselWrapper itemCount={2} label='full-stack projects'>
            <ProjectCardSkeleton />
            <ProjectCardSkeleton />
          </CarouselWrapper>
          <CarouselWrapper itemCount={2} label='AI projects'>
            <ProjectCardSkeleton />
            <ProjectCardSkeleton />
          </CarouselWrapper>
        </div>
      </section>
    )
  }

  // Error state
  if (error) {
    return (
      <section id='projects' className='w-full flex flex-col gap-y-4 scroll-mt-20'>
        <div className='mx-auto px-4'>
          <h1 className='font-press text-[#0F766E] dark:text-[#2DD4BF] text-center text-sm sm:text-base'>PROJECTS</h1>
        </div>
        <div className='mx-auto px-4 text-center text-sm text-[#7F7B82] dark:text-[#BFACB5]'>
          Error loading projects: {error}
        </div>
      </section>
    )
  }

  return (
    <section id='projects' className='w-full flex flex-col gap-y-4 scroll-mt-20'>
      <div className='mx-auto px-4'>
        <h1 className='font-press text-[#0F766E] dark:text-[#2DD4BF] text-center text-sm sm:text-base'>PROJECTS</h1>
      </div>

      <div className='flex flex-col gap-y-4'>
        <CarouselWrapper itemCount={fullStackProjects.length} label='full-stack projects' loop>
          {renderProjectCards(fullStackProjects)}
        </CarouselWrapper>

        <CarouselWrapper itemCount={aiProjects.length} label='AI projects' loop>
          {renderProjectCards(aiProjects)}
        </CarouselWrapper>
      </div>

      {previewProject && (
        <ProjectMediaModal
          project={previewProject}
          onClose={() => setPreviewProject(null)}
        />
      )}
    </section>
  )
}

export default Projects
