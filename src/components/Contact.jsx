import { FaGithub, FaLinkedin, FaEnvelope, FaTwitter } from 'react-icons/fa'
import { useSound } from '../context/SoundContext'

function Contact() {
    const { playSFX } = useSound()

    const socialLinks = [
        {
            name: 'GitHub',
            icon: FaGithub,
            url: 'https://github.com/avinashboruah',
            color: 'hover:text-[#7F7B82] dark:hover:text-[#BFACB5]'
        },
        {
            name: 'LinkedIn',
            icon: FaLinkedin,
            url: 'https://www.linkedin.com/in/avinash-boruah-7a4380250/',
            color: 'hover:text-[#7F7B82] dark:hover:text-[#BFACB5]'
        },
        {
            name: 'Email',
            icon: FaEnvelope,
            url: 'mailto:avinashboruah01@gmail.com',
            color: 'hover:text-[#7F7B82] dark:hover:text-[#BFACB5]'
        },
        {
            name: 'X',
            icon: FaTwitter,
            url: 'https://x.com/avinash_boruah',
            color: 'hover:text-[#7F7B82] dark:hover:text-[#BFACB5]'
        }
    ]

    return (
        <section id='contact' className='w-full flex flex-col gap-y-6 my-8 scroll-mt-20'>
            {/* Header */}
            <div className='mx-auto px-4'>
                <h1 className='font-press text-[#0F766E] dark:text-[#2DD4BF] text-center text-sm sm:text-base'>GET IN TOUCH</h1>
            </div>

            {/* Main Content */}
            <div className='w-full max-w-4xl mx-auto px-4 sm:px-6'>
                <div className='border border-[#BFACB5] dark:border-[#BFACB5]/50 rounded-sm p-6 sm:p-8 bg-[#E5D0CC]/10 dark:bg-[#444554]/40 w-full'>
                    <div className='flex flex-col items-center gap-5'>

                        {/* Social Links */}
                        <div className='flex flex-col items-center gap-4 w-full'>
                            <p className='text-xs text-[#172121]/60 dark:text-[#E5D0CC]/60 uppercase tracking-wider'>
                                Connect with me
                            </p>
                            <div className='flex flex-wrap justify-center gap-4 sm:gap-6'>
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.url}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        onClick={() => playSFX('open')}
                                        className={`p-1.5 text-[#172121]/80 dark:text-[#E5D0CC]/80 ${social.color} transition-all duration-300 sm:hover:scale-110 active:scale-95`}
                                        title={social.name}
                                        aria-label={social.name}
                                    >
                                        <social.icon size={28} />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Footer Message */}
                        <div className='text-center'>
                            <p className='text-xs text-[#172121]/50 dark:text-[#E5D0CC]/50'>
                                Feel free to reach out for collaborations or just a friendly chat
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact
