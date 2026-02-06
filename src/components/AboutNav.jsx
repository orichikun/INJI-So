import profileImg from "../assets/profile.png";

const AboutNav = () => {
  const experiences = [
    "TV producer & director with a decade of experience.",
    "Participated in 12 shows.",
    "Launched 7 show form the scratch.",
    "Variety and music show expert.",
    "K-pop insider.",
    "Amateur 3D artist.",
  ];
  return (
    <section className="bg-[#72767A] min-h-150 rounded-2xl flex items-center justify-center m-10 mt-40 p-8 md:p-16">
      <div className=" w-full grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
        {/* Left Side: Portrait Image */}
        <div className="relative">
          <div className="absolute -top-12 left-0 text-white ">
            <p className="text-xs font-medium tracking-widest opacity-90">
              01/
            </p>
            <h3 className="text-sm font-bold tracking-widest uppercase mt-1">
              About Me
            </h3>
          </div>

          <div className="w-full   mx-60 overflow-hidden ">
            <img
              src={profileImg}
              alt="Portrait"
              className="w-full h-155  object-cover "
            />
          </div>
        </div>

        {/* Right Side: Experience List */}
        <div className="text-white font-sans">
          <div className="w-12 h-px bg-white/60 mb-8"></div>

          <ul className="space-y-4">
            {experiences.map((item, index) => (
              <li
                key={index}
                className="text-lg md:text-xl font-light tracking-wide leading-relaxed"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutNav;
