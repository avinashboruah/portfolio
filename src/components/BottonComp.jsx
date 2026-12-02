import { FaGithub } from "react-icons/fa6";
import { useSound } from "../context/SoundContext";

function BottonComp() {
  const { playSFX } = useSound();

  return (
    <div className="text-xs flex flex-wrap justify-center items-center text-center text-[#172121]/60 dark:text-white/50 gap-x-2 gap-y-1 px-4 py-5">
      <span>By <span className="underline text-[#7F7B82] dark:text-[#BFACB5]">Avinash Boruah</span><span className="dark:text-[#E5D0CC]"> ✨ </span>the repo on GitHub</span>
      <a
        href="https://github.com/avinashboruah/Portfolio"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => playSFX('open')}
        aria-label="Portfolio repository on GitHub"
        className="inline-flex items-center p-1 text-[#7F7B82] dark:text-[#BFACB5] hover:underline"
      >
        <FaGithub size={15} />
      </a>
    </div>
  )
}

export default BottonComp