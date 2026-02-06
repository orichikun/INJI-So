import React from 'react';

const AllButton = () => {
  return (
    <button className="
      /* Layout & Typography */
      px-8 py-3 
      text-black text-lg md:text-xl font-light tracking-widest
      
      /* The Shape & Background */
      relative overflow-hidden
      bg-[#F5EAD4]/40 backdrop-blur-md
      rounded-[1.2rem]
      
      /* The Thick Frosted Border */
      border-[5px] border-[#F5EAD4]/60
      
      /* Effects & Transitions */
      shadow-sm
      hover:bg-[#F5EAD4]/60 
      hover:scale-[1.02]
      active:scale-[0.98]
      transition-all duration-300
      
      /* Flexbox centering */
      flex items-center justify-center
    ">
      <span className="relative z-10">SEE ALL</span>
      
      {/* Internal Soft Glow Layer */}
      <div className="absolute inset-0 bg-linear-to-br from-white/20 to-transparent pointer-events-none"></div>
    </button>
  );
};

export default AllButton;