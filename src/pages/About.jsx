import aboutImg from "../assets/about.jpg";
import { experiences } from "../assets/data";
import FilmNavbar from "../components/FilmNavbar";
import Footer from "../components/Footer";
import InterestsSection from "../components/InterestsSection";

const About = () => {
  return (
    <div className="min-h-screen">
      <FilmNavbar />

      <div className="relative h-[85vh] w-full overflow-hidden bg-black">
        <img
          src={aboutImg}
          alt="about"
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />

        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-linear-to-t from-white via-white/20 to-transparent"></div>

        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-12 max-w-400 mx-auto">
          <h1 className=" md:text-[9rem]  text-white tracking-tighter leading-none drop-shadow-2xl ">
            ABOUT <span>ME</span>
          </h1>
          <p className="text-white/90 text-sm md:text-xl font-light leading-relaxed max-w-xl mt-4 md:ml-2 drop-shadow-md">
            From fangirl to producer — still creating with the heart of a fan.
          </p>
        </div>
      </div>

      <div className="relative z-10 mt-30 pb-24 bg-linear-to-b from-transparent via-[#e4bcd7] to-[#efefeb]">
        <section className=" bg-white min-h-screen py-20 px-6 ">
          <div className="max-w-400 mx-auto">
            {/* --- Header --- */}
            <h2 className="text-3xl md:text-4xl font-medium uppercase text-center tracking-wide text-black mb-12">
              Work Experience
            </h2>

            
            <div className="w-full h-40 md:h-80 bg-[#D9D9D9] rounded-3xl mb-16 shadow-inner"></div>

            
            <div className="relative">
              
              <div className="absolute left-36 top-2 bottom-10 w-px bg-gray-300"></div>

              <div className="space-y-12">
                {experiences.map((item, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-[3.5rem_2rem_1fr] md:grid-cols-[6rem_3rem_1fr] gap-x-2 md:gap-x-6 items-start group"
                  >
                    {/* 1. Year Column */}
                    <div className="text-right pt-1">
                      <span className="text-sm md:text-2xl font-medium text-gray-900 tracking-wide">
                        {item.year}
                      </span>
                    </div>

                    {/* 2. Dot Column */}
                    <div className="relative flex justify-center pt-2">
                      {/* The Black Dot */}
                      <div className="w-3 h-3 bg-black rounded-full z-10 ring-4 ring-white"></div>
                    </div>

                    {/* 3. Content Column */}
                    <div className="pt-0.5">
                      <h3 className="text-lg md:text-3xl font-medium text-black mb-2 tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-sm md:text-2xl text-gray-600 font-light leading-relaxed mb-6">
                        {item.description}
                      </p>

                      {/* The bottom separator line */}
                      <div className="w-full h-px bg-gray-300/80"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <InterestsSection />
        <Footer />
      </div>
    </div>
  );
};

export default About;
