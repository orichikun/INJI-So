import artImg from "../assets/3d.png";
import AllButton from "./Button";

const ArtWork = () => {
  return (
    <section className="relative w-full px-6 md:px-12 py-16  mx-auto">
      <header className="flex justify-between items-end mb-10">
        <div className="space-y-3">
          <div className="w-10 h-[1.5px] bg-black"></div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900">
            3D Animation/Art Works
          </h2>
        </div>

        <AllButton />
      </header>

      <div className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl shadow-blue-900/10">
        <img
          src={artImg}
          alt="3D Artwork"
          className="w-full aspect-video md:aspect-21/9 object-cover transition-transform duration-1000 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent opacity-40 group-hover:opacity-60 transition-opacity"></div>
      </div>
    </section>
  );
};

export default ArtWork;
