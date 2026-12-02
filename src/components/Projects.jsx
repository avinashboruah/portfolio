import ProjectCard from './ProjectCard'
import ProjectCardSkeleton from './ProjectCardSkeleton'
import CarouselWrapper from './CarouselWrapper'
import { ProjectName } from '../data/ProjectData'
import { fetchAllProjects } from '../utils/fetchGitHubprojects'
import { useState, useEffect } from 'react'

function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch projects from GitHub on component mount
  useEffect(() => {
    async function loadProjects() {
      try {
        setLoading(true)
        const fetchedProjects = await fetchAllProjects(ProjectName)
        await new Promise(resolve => (setTimeout(resolve, 1500)))
        setProjects(fetchedProjects)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadProjects()
  }, [])

  // Loading state
  if (loading) {
    return (
      <div className='w-full flex flex-col gap-y-4'>
        <div className='mx-auto px-4'>
          <h1 className='font-press text-[#0F766E] dark:text-[#2DD4BF] text-center text-sm sm:text-base'>PROJECTS</h1>
        </div>
        <CarouselWrapper itemCount={3} label='projects'>
          <ProjectCardSkeleton />
          <ProjectCardSkeleton />
          <ProjectCardSkeleton />
        </CarouselWrapper>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className='w-full flex flex-col gap-y-4'>
        <div className='mx-auto px-4'>
          <h1 className='font-press text-[#0F766E] dark:text-[#2DD4BF] text-center text-sm sm:text-base'>PROJECTS</h1>
        </div>
        <div className='mx-auto px-4 text-center text-sm text-[#7F7B82] dark:text-[#BFACB5]'>
          Error loading projects: {error}
        </div>
      </div>
    )
  }

  return (
    <div className='w-full flex flex-col gap-y-4'>
      <div className='mx-auto px-4'>
        <h1 className='font-press text-[#0F766E] dark:text-[#2DD4BF] text-center text-sm sm:text-base'>PROJECTS</h1>
      </div>
      <CarouselWrapper itemCount={projects.length} label='projects'>
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            projectName={project.projectName}
            description={project.description}
            link={project.link}
            github={project.github}
            tech={project.tech}
          />
        ))}
      </CarouselWrapper>
    </div>
  )
}

export default Projects