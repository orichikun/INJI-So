

const Hero = () => {
  return (
    <>
    <section className="text-center mt-30 mb-32">
        <h2 className=" text-[80px]  font-semibold mb-6  ">
          HELLO, I'M INJI
        </h2>
        <p className="text-lg text-slate-600 mb-10 max-w-xl mx-auto">
          Producer & director who stays up late to create <br /> 
          stories worth staying up late for
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-16">
          {['ABOUT ME', 'FILMOGRAPHY', 'ART WORKS', 'NEWS'].map((btn) => (
            <button key={btn} className="px-10 py-5 rounded-full border-2 border-slate-300 text-md font-semibold bg-transparent/50 backdrop-blur-3xl hover:bg-black/50 hover:text-white transition-all">
              {btn}
            </button>
          ))}
        </div>
      </section>

      
      
      </>

      
      
  )
}

export default Hero