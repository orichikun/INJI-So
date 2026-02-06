import { toolGroups } from "../assets/data";


const ToolsSection = () => {
  

  return (
    <section className="w-full py-20 px-6 bg-linear-to-b from-white to-[#F9F9F4] font-sans">
      <div className="max-w-6xl mx-auto">
        
        
        <h2 className="text-3xl md:text-4xl font-medium uppercase text-center tracking-widest text-black mb-16">
          Tools
        </h2>

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {toolGroups.map((group, idx) => (
            <div key={idx} className="flex flex-col items-center">
             
              <h3 className="text-lg font-medium text-gray-900 mb-6 tracking-wide">
                {group.category}
              </h3>

              
              <div className="w-full bg-white/40 backdrop-blur-md border border-white/80 rounded-4xl p-8 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] space-y-8">
                {group.tools.map((tool, tIdx) => (
                  <div key={tIdx} className="flex items-center space-x-5 group cursor-default">
                   
                    <div className="w-14 h-14 shrink-0 bg-white rounded-2xl shadow-md overflow-hidden flex items-center justify-center p-0.5 group-hover:scale-105 transition-transform duration-300">
                      <img 
                        src={tool.icon} 
                        alt={tool.name} 
                        className="w-full h-full object-contain"
                        // onError={(e) => { e.target.src = "https://via.placeholder.com/60?text=Logo"; }}
                      />
                    </div>
                    
                    <span className="text-base font-light text-gray-800 tracking-tight leading-tight">
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ToolsSection;