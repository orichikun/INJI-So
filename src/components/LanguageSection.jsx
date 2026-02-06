import React from "react";

const LanguageSection = () => {
  const languages = [
    {
      level: "Native",
      name: "Korean",

      flag: "🇰🇷",
    },
    {
      level: "Proficient",
      name: "English (Business level)",
      flag: "🇺🇸",
    },
    {
      level: "Familiar",
      name: "Chinese",
      flag: "🇨🇳",
    },
  ];

  return (
    <section className="w-full py-24 px-6 bg-transparent font-sans">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-medium uppercase text-center tracking-[0.2em] text-black mb-16">
          Language
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          {languages.map((lang, index) => (
            <div key={index} className="flex flex-col items-center">
              <span className="text-lg font-medium text-gray-900 mb-6 tracking-wide">
                {lang.level}
              </span>

              <div className="w-full h-24 flex items-center px-8 bg-white/30 backdrop-blur-md border border-white/60 rounded-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.03)] hover:bg-white/40 transition-all duration-300">
                <div className="text-4xl mr-6 drop-shadow-sm transform -rotate-3 group-hover:rotate-0 transition-transform">
                  {lang.flag}
                </div>

                <span className="text-base md:text-lg font-light text-gray-800 tracking-tight">
                  {lang.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LanguageSection;
