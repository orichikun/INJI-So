import { PencilLine, Calendar, PlayCircle } from "lucide-react";
import ToolsSection from "../components/ToolsSection";
import LanguageSection from "../components/LanguageSection";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const Skills = () => {
  return (
    <div className="relative min-h-screen w-full bg-[#FCFCF7] font-sans overflow-hidden">
      {/* --- Background Gradient Layer --- */}
      {/* These blurred blobs recreate the yellow/green/blue wash seen in the screenshot */}
      <div className="absolute top-[-10%] right-[-10%] w-[70vw] h-[70vw] bg-[#FCD842] rounded-full blur-[120px] opacity-60 mix-blend-multiply pointer-events-none"></div>
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#D4E8B0] rounded-full blur-[100px] opacity-60 mix-blend-multiply pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-[#A8D8F0] rounded-full blur-[120px] opacity-50 mix-blend-multiply pointer-events-none"></div>

      {/* Optional Noise Texture (adds that subtle grain) */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      ></div>

      <div className="relative z-10 flex flex-col min-h-screen  mx-auto px-6 md:px-12">
        <Navbar />

        {/* --- Quote Section --- */}
        <div className="grow flex flex-col items-center justify-center text-center max-w-3xl mx-auto mb-20">
          <div className="text-5xl md:text-6xl font-serif font-bold text-black mb-6">
            “
          </div>

          <h2 className="text-xl md:text-2xl leading-relaxed font-normal text-gray-900 tracking-wide">
            Great concepts are born from a deep understanding of technology. I
            explore production methods that bridge innovation with the
            audience’s experience.
          </h2>

          <div className="text-5xl md:text-6xl font-serif font-bold text-black mt-6 transform rotate-180">
            “
          </div>
        </div>

        {/* --- Expertise Cards --- */}
        <div className=" grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-20">
          {/* Card 1 */}
          <div className="bg-[#7F7F7F] rounded-xl aspect-square flex flex-col items-center justify-center text-white p-8 shadow-lg hover:bg-[#757575] transition-colors cursor-pointer group">
            <span className="text-[10px] uppercase tracking-[0.2em] font-medium mb-12 opacity-80">
              Expertise
            </span>
            <div className="mb-12">
              <PencilLine strokeWidth={1.5} className="w-12 h-12" />
            </div>
            <span className="text-sm font-medium tracking-wide">
              Content
              <br />
              Development
            </span>
          </div>

          {/* Card 2 */}
          <div className="bg-[#7F7F7F] rounded-xl aspect-square flex flex-col items-center justify-center text-white p-8 shadow-lg hover:bg-[#757575] transition-colors cursor-pointer group">
            <span className="text-[10px] uppercase tracking-[0.2em] font-medium mb-12 opacity-80">
              Expertise
            </span>
            <div className="mb-12">
              <Calendar strokeWidth={1.5} className="w-12 h-12" />
            </div>
            <span className="text-sm font-medium tracking-wide">
              Production
              <br />
              Management
            </span>
          </div>

          {/* Card 3 */}
          <div className="bg-[#7F7F7F] rounded-xl aspect-square flex flex-col items-center justify-center text-white p-8 shadow-lg hover:bg-[#757575] transition-colors cursor-pointer group">
            <span className="text-[10px] uppercase tracking-[0.2em] font-medium mb-12 opacity-80">
              Expertise
            </span>
            <div className="mb-12">
              <PlayCircle strokeWidth={1.5} className="w-12 h-12" />
            </div>
            <span className="text-sm font-medium tracking-wide">
              Video Editing
            </span>
          </div>
        </div>

        <ToolsSection />
        <LanguageSection />
        <Footer />
      </div>
    </div>
  );
};

export default Skills;
