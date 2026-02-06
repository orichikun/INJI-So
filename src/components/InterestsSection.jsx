import overwatch from "../assets/card-2.png";
import tannesImg from "../assets/card-1.png";
import kpop from "../assets/card-3.png";

import { Sailboat, Coins, CircleDashed, Cloud } from "lucide-react";

const InterestsSection = () => {
  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center py-20 px-6  bg-linear-to-br from-[#EAF9FF] via-[#F0F4FF] to-[#FFF5E6]">
      <h2 className="text-4xl md:text-5xl font-medium uppercase tracking-wide text-black mb-16">
        Interests
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 max-w-6xl w-full">
        <div className="flex flex-col items-center group">
          <div className="relative w-full aspect-square rounded-[2.5rem] bg-white/30 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] flex flex-col items-center justify-center p-6 hover:bg-white/40 transition-all duration-300">
            <div className="grid grid-cols-2 gap-4 mb-4 opacity-80">
              <Sailboat className="w-8 h-8 text-gray-700 stroke-[1.5]" />
              <div className="w-8 h-8 rounded-full bg-yellow-300 flex items-center justify-center">
                <span className="text-yellow-600 text-xs font-bold">●</span>
              </div>
              <CircleDashed className="w-8 h-8 text-white fill-white/50" />
              <Cloud className="w-8 h-8 text-blue-300 fill-blue-300" />
            </div>
            <span className="text-xs font-bold tracking-tight text-gray-800 mt-2">
              ElevenLabs
            </span>

            <div className="absolute inset-0 rounded-[2.5rem] bg-linear-to-br from-white/40 to-transparent pointer-events-none"></div>
          </div>
          <p className="mt-6 text-lg md:text-xl font-light text-black tracking-wide">
            AI Video generating
          </p>
        </div>

        <div className="flex flex-col items-center group">
          <div className="relative w-full aspect-square rounded-[2.5rem] bg-white/30 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] flex items-center justify-center p-8 hover:bg-white/40 transition-all duration-300">
            <img
              src={overwatch}
              alt="Overwatch 2"
              className="w-3/4 opacity-80 group-hover:opacity-100 transition-opacity"
            />
            <div className="absolute inset-0 rounded-[2.5rem] bg-linear-to-br from-white/40 to-transparent pointer-events-none"></div>
          </div>
          <p className="mt-6 text-lg md:text-xl font-light text-black tracking-wide">
            Overwatch 2
          </p>
        </div>

        <div className="flex flex-col items-center group">
          <div className="relative w-full aspect-square rounded-[2.5rem] overflow-hidden bg-white/30 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] hover:bg-white/40 transition-all duration-300">
            <img
              src={tannesImg}
              alt="Tennis"
              className="w-full h-full object-cover p-2 rounded-[2.8rem]"
            />
            <div className="absolute inset-0 rounded-[2.5rem] ring-1 ring-white/50 pointer-events-none"></div>
          </div>

          <p className="mt-6 text-lg md:text-xl font-light text-black tracking-wide">
            Tennis
          </p>
        </div>

        <div className="flex flex-col items-center group">
          <div className="relative w-full aspect-square rounded-[2.5rem] bg-[#F5F2EE]/80 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] flex flex-col items-center justify-center p-6 hover:bg-white/90 transition-all duration-300">
            <div className="mb-2">
              <img
                src={kpop}
                alt="Tennis"
                className="w-full h-full object-cover p-2 rounded-[2.8rem]"
              />
            </div>
            <span className="text-xl font-bold text-[#4A3B32] tracking-wide uppercase">
              Cortis
            </span>
            <div className="absolute inset-0 rounded-[2.5rem] bg-linear-to-br from-white/60 to-transparent pointer-events-none"></div>
          </div>
          <p className="mt-6 text-lg md:text-xl font-light text-black tracking-wide">
            K-Pop
          </p>
        </div>
      </div>
    </section>
  );
};

export default InterestsSection;
