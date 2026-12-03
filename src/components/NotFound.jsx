import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { FiAlertTriangle } from "react-icons/fi";
import { useSound } from "../context/SoundContext";

export default function NotFound() {
  const navigate = useNavigate();
  const { playSFX } = useSound();

  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <div className="border border-[#BFACB5] dark:border-[#BFACB5]/40 rounded-sm p-6 sm:p-10 max-w-lg w-full text-center bg-[#E5D0CC]/10 dark:bg-[#444554]/40 backdrop-blur-sm shadow-xl">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-[#BFACB5]/20 dark:bg-[#BFACB5]/30 rounded-full">
            <FiAlertTriangle className="text-[#0F766E] dark:text-[#2DD4BF]" size={44} />
          </div>
        </div>

        <h1 className="text-lg sm:text-2xl font-bold mb-4 text-[#172121] dark:text-white font-press leading-relaxed">
          404 — PAGE NOT FOUND
        </h1>

        <p className="text-sm text-[#172121]/75 dark:text-white/70 mb-8 leading-relaxed">
          The page you are looking for does not exist or may have been moved.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => {
              playSFX('select');
              navigate("/");
            }}
            className="flex items-center justify-center gap-2 px-6 py-2.5 bg-[#BFACB5] dark:bg-[#BFACB5] text-[#172121] rounded hover:bg-[#7F7B82] dark:hover:bg-[#7F7B82] transition-all duration-300 sm:hover:scale-105 active:scale-95 font-semibold text-sm cursor-pointer"
          >
            <FaArrowLeft size={14} />
            Go Back Home
          </button>

          <button
            type="button"
            onClick={() => {
              playSFX('toggle-off');
              window.history.back();
            }}
            className="px-6 py-2.5 border border-[#BFACB5] dark:border-[#BFACB5] text-[#172121] dark:text-[#E5D0CC] rounded hover:bg-[#BFACB5]/20 dark:hover:bg-[#444554] transition-all duration-300 sm:hover:scale-105 active:scale-95 font-semibold text-sm cursor-pointer"
          >
            Previous Page
          </button>
        </div>
      </div>
    </div>
  );
}
