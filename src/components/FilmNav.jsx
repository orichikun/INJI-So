import React from "react";
import AllButton from "./Button";
import { projects } from "../assets/data";

const FilmNav = () => {
  return (
    <section className="min-h-screen  p-6 md:p-12  ">
      <div className="max-w-max mx-auto mt-20">
        <header className="mb-10">
          <p className="text-xs font-bold tracking-widest text-gray-900 mb-6 ">
            02/ <br /> PROJECTS
          </p>
          <div className="flex justify-between items-end mt-20">
            <div>
              <div className="w-12 h-0.5 bg-black mb-4"></div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
                Filmography
              </h2>
            </div>
            <AllButton />
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((item, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-[2.5rem] group cursor-pointer ${item.className}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

              <div className="absolute bottom-0 left-0 p-8 md:p-10">
                <h3 className="text-white text-3xl md:text-4xl font-bold tracking-tight">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FilmNav;
