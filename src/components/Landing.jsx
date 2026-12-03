import BottonComp from './BottonComp';
import Greetings from './Greetings';
import Navbar from './Navbar';
import CurrentProject from './CurrentProject';
import Projects from './Projects';
import Experience from './Experience';
import Certificates from './Certificates';
import Contact from './Contact';
import BackToTop from './BackToTop';

function Landing() {
  return (
    <div className='min-h-screen flex flex-col px-1'>
      <Navbar />
      <main className='flex-grow'>
        <section className='min-h-screen flex flex-col justify-evenly pt-16 pb-6 sm:pt-20 sm:pb-8 gap-y-4 sm:gap-y-6'>
          <Greetings />
          <CurrentProject />
        </section>
        <div className='pt-6 sm:pt-8'>
          <Projects />
        </div>
        <Experience />
        <Certificates />
        <Contact />
      </main>

      <BottonComp />
      <BackToTop />
    </div>
  )
}

export default Landing
