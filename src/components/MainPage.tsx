import { useState } from 'react';
import { motion } from 'motion/react';
import Guidelines from './Guidelines';
import StructureMap from './StructureMap';
import Personnel from './Personnel';
import MarineEntities from './MarineEntities';

type Category = '기지정보' | '구성인원' | '해양개체';

export default function MainPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('기지정보');

  const categories: Category[] = ['기지정보', '구성인원', '해양개체'];

  return (
    <motion.div 
      className="min-h-screen flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Main Hero Section */}
      <div className="relative w-full h-[60vh] md:h-[70vh] flex-shrink-0">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://igx.kr/d/6T/v/0')` }}
        ></div>
        {/* Fade out to bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark/50 to-dark"></div>
        
        {/* Slogan */}
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-display text-white text-center leading-tight drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)]"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            너희들은 작살일지니<br/>
            <span className="text-hologram">꿰뚫고, 비틀어라.</span>
          </motion.h1>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-grow flex flex-col items-center -mt-20 relative z-10 px-4 pb-20 max-w-7xl mx-auto w-full">
        
        {/* Navigation */}
        <nav className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12 bg-iron/80 p-2 rounded-lg border border-iron-light backdrop-blur-sm shadow-[0_0_15px_rgba(0,243,255,0.1)]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 md:px-8 md:py-3 font-display text-lg md:text-xl transition-all duration-300 rounded ${
                activeCategory === cat 
                  ? 'bg-hologram/20 text-hologram border border-hologram shadow-[0_0_10px_rgba(0,243,255,0.3)]' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              {cat}
            </button>
          ))}
        </nav>

        {/* Dynamic Content */}
        <div className="w-full">
          {activeCategory === '기지정보' && (
            <div className="flex flex-col gap-16 w-full">
              <Guidelines />
              <StructureMap />
            </div>
          )}
          {activeCategory === '구성인원' && <Personnel />}
          {activeCategory === '해양개체' && <MarineEntities />}
        </div>
      </div>
    </motion.div>
  );
}
