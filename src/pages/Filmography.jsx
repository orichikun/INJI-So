import { useRef } from "react";
import filmBg from "../assets/film-bg.jpg";
import FilmNavbar from "../components/FilmNavbar";

import Footer from "../components/Footer";
import { artWork, live, music, show } from "../assets/data";
import { ArrowRight } from "lucide-react";

const Filmography = () => {
  const scrollRef = useRef(null);

  // Smooth scroll handler
  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 400, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-200">
      <FilmNavbar />

      <div className="relative h-[85vh] w-full overflow-hidden bg-black">
        <img
          src={filmBg}
          alt="Studio Background"
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />

        <div className="absolute inset-0 bg-black/30"></div>

        <div className="absolute bottom-0 left-0 right-0 h-64 bg-linear-to-t from-white via-white/20 to-transparent"></div>

        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-12  mx-auto ">
          <h1 className="text-3xl md:text-[9rem]  text-white tracking-tighter leading-none drop-shadow-2xl ">
            FILMOGRAPHY
          </h1>
          <p className="text-white/90 text-sm md:text-xl font-light leading-relaxed max-w-xl mt-2 md:ml-2 drop-shadow-md">
            Producer & director who stays up to late to create stories
            <br className="hidden md:block" />
            worth staying up late for
          </p>
        </div>
      </div>

      <div className="relative z-10 mt-30 pb-24 bg-linear-to-b from-transparent via-[#e4bcd7] to-[#efefeb] ">
        <div className="max-w-400 mx-auto px-6 md:px-12 pt-10">
          {/* Section Header */}
          <h2 className="text-black text-lg md:text-2xl font-bold uppercase tracking-wider mb-8">
            Variety / Reality Shows
          </h2>

          <div className="relative group">
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8 pl-1"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {show.map((show, index) => (
                <div
                  key={index}
                  className="shrink-0 w-[85vw] md:w-150 snap-start"
                >
                  <div className="relative  overflow-hidden rounded-2xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-all duration-300 group/card cursor-pointer">
                    <img
                      src={show.image}
                      alt={show.title}
                      className="w-full aspect-video object-cover transition-transform duration-700 group-hover/card:scale-105"
                    />

                    <div className="absolute inset-0 bg-white/0 group-hover/card:bg-white/10 transition-colors duration-300"></div>
                  </div>

                  <h3 className="mt-4 text-lg font-medium text-gray-900 tracking-tight">
                    {show.title}
                  </h3>
                </div>
              ))}
            </div>

            <button
              onClick={scrollRight}
              className="absolute -right-2 top-[40%] transform -translate-y-1/2 z-20 
                w-12 h-16 flex items-center justify-center
                bg-white/40 backdrop-blur-md border border-white/60 rounded-xl shadow-lg
                hover:bg-white/60 transition-all duration-300 group"
            >
              <ArrowRight />
            </button>
          </div>
        </div>

        <div className="max-w-400 mx-auto px-6 md:px-12 pt-10">
          <h2 className="text-black text-lg md:text-2xl font-bold uppercase tracking-wider mb-8">
            Variety / Reality Shows
          </h2>

          <div className="relative group">
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8 pl-1"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {music.map((show, index) => (
                <div
                  key={index}
                  className="shrink-0 w-[85vw] md:w-150 snap-start"
                >
                  <div className="relative overflow-hidden rounded-2xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-all duration-300 group/card cursor-pointer">
                    <img
                      src={show.image}
                      alt={show.title}
                      className="w-full aspect-video object-cover transition-transform duration-700 group-hover/card:scale-105"
                    />

                    <div className="absolute inset-0 bg-white/0 group-hover/card:bg-white/10 transition-colors duration-300"></div>
                  </div>

                  <h3 className="mt-4 text-lg font-medium text-gray-900 tracking-tight">
                    {show.title}
                  </h3>
                </div>
              ))}
            </div>

            <button
              onClick={scrollRight}
              className="absolute -right-2 top-[40%] transform -translate-y-1/2 z-20 
                w-12 h-16 flex items-center justify-center
                bg-white/40 backdrop-blur-md border border-white/60 rounded-xl shadow-lg
                hover:bg-white/60 transition-all duration-300 group"
            >
              <ArrowRight />
            </button>
          </div>
        </div>

        <div className="max-w-400 mx-auto px-6 md:px-12 pt-10">
          <h2 className="text-black text-lg md:text-2xl  uppercase tracking-wider mb-8">
            Variety / Reality Shows
          </h2>

          <div className="relative group">
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8 pl-1"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {live.map((show, index) => (
                <div
                  key={index}
                  className="shrink-0 w-[85vw] md:w-150 snap-start"
                >
                  <div className="relative overflow-hidden rounded-2xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-all duration-300 group/card cursor-pointer">
                    <img
                      src={show.image}
                      alt={show.title}
                      className="w-full aspect-video object-cover transition-transform duration-700 group-hover/card:scale-105"
                    />

                    <div className="absolute inset-0 bg-white/0 group-hover/card:bg-white/10 transition-colors duration-300"></div>
                  </div>

                  <h3 className="mt-4 text-lg font-medium text-gray-900 tracking-tight">
                    {show.title}
                  </h3>
                </div>
              ))}
            </div>

            <button
              onClick={scrollRight}
              className="absolute -right-2 top-[40%] transform -translate-y-1/2 z-20 
                w-12 h-16 flex items-center justify-center
                bg-white/40 backdrop-blur-md border border-white/60 rounded-xl shadow-lg
                hover:bg-white/60 transition-all duration-300 group"
            >
              <ArrowRight />
            </button>
          </div>
        </div>

        <div className="max-w-400 mx-auto px-6 md:px-12 pt-10">
          <h2 className="text-black text-lg md:text-2xl font-bold uppercase tracking-wider mb-8">
            Variety / Reality Shows
          </h2>

          <div className="relative group">
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8 pl-1"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {artWork.map((show, index) => (
                <div
                  key={index}
                  className="shrink-0 w-[85vw] md:w-150 snap-start"
                >
                  <div className="relative overflow-hidden rounded-2xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-all duration-300 group/card cursor-pointer">
                    <img
                      src={show.image}
                      alt={show.title}
                      className="w-full aspect-16/10 object-cover transition-transform duration-700 group-hover/card:scale-105"
                    />

                    <div className="absolute inset-0 bg-white/0 group-hover/card:bg-white/10 transition-colors duration-300"></div>
                  </div>

                  <h3 className="mt-4 text-lg font-medium text-gray-900 tracking-tight">
                    {show.title}
                  </h3>
                </div>
              ))}
            </div>

            {/* Navigation Arrow (Floating Right) */}
            <button
              onClick={scrollRight}
              className="absolute -right-2 top-[40%] transform -translate-y-1/2 z-20 
                w-12 h-16 flex items-center justify-center
                bg-white/40 backdrop-blur-md border border-white/60 rounded-xl shadow-lg
                hover:bg-white/60 transition-all duration-300 group"
            >
              <ArrowRight />
            </button>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Filmography;
