import  { useRef } from 'react'
import { ArrowRight } from "lucide-react";

const NewsWriting = () => {
    const scrollRef = useRef(null);

  // Function to handle the manual scroll button
  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth / 2 
        : scrollLeft + clientWidth / 2;
      
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const slides = [1, 2, 3, 4, 5]; 


  return (
    <section className="">
      <div className="max-w-7xl mx-auto">
        
        
        <header className="mb-8">
          <p className="text-[10px] font-bold tracking-[0.2em] text-gray-600 uppercase">
            03/
          </p>
          <h2 className="text-sm font-bold tracking-widest text-gray-900 uppercase mt-1">
            News & Writings
          </h2>
        </header>

        
        <div className="relative bg-cyan-50 backdrop-blur-xl border border-white/60 rounded-[2.5rem] p-4 md:p-10 shadow-xl shadow-blue-200/20">
          
          
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {slides.map((_, index) => (
              <div 
                key={index}
                className="min-w-[70%] md:min-w-[30%] aspect-square bg-[#D9D9D9] rounded-lg snap-start shrink-0 transition-transform duration-300 hover:scale-[1.02] cursor-pointer"
              >
                
              </div>
            ))}
          </div>

          
          <button 
            onClick={() => scroll('right')}
            className="absolute right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-16 
              bg-white/30 backdrop-blur-md border border-white/80 rounded-xl
              flex items-center justify-center hover:bg-white/50 transition-all group"
          >
            <ArrowRight />
          </button>

        </div>
      </div>
    </section>
  )
}

export default NewsWriting