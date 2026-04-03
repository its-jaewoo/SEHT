import { motion } from 'motion/react';
import React, { useState, useEffect } from 'react';

interface EntryDoorProps {
  onEnter: () => void;
}

const EntryDoor: React.FC<EntryDoorProps> = ({ onEnter }) => {
  const [stage, setStage] = useState<'idle' | 'open'>('idle');

  useEffect(() => {
    const sequence = async () => {
      // 잠시 대기 후 문 열림 애니메이션 시작
      await new Promise(r => setTimeout(r, 1000));
      setStage('open');
      
      // 문이 완전히 열린 후 메인 페이지로 전환
      await new Promise(r => setTimeout(r, 1200));
      onEnter();
    };
    sequence();
  }, [onEnter]);

  return (
    <motion.div 
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8 } }}
    >
      {/* Left Door */}
      <motion.div 
        className="w-1/2 h-full bg-black border-r border-hologram/50 flex justify-end items-center overflow-hidden relative shadow-[10px_0_30px_rgba(230,242,255,0.15)]"
        animate={{ x: stage === 'open' ? '-100%' : '0%' }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* Hologram Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(230,242,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(230,242,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px] opacity-50"></div>
        <span className="text-white font-display text-[20vw] md:text-[15vw] leading-none tracking-tighter drop-shadow-[0_0_15px_rgba(230,242,255,0.8)] relative z-10">
          SE
        </span>
      </motion.div>

      {/* Right Door */}
      <motion.div 
        className="w-1/2 h-full bg-black border-l border-hologram/50 flex justify-start items-center overflow-hidden relative shadow-[-10px_0_30px_rgba(230,242,255,0.15)]"
        animate={{ x: stage === 'open' ? '100%' : '0%' }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* Hologram Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(230,242,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(230,242,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px] opacity-50"></div>
        <span className="text-white font-display text-[20vw] md:text-[15vw] leading-none tracking-tighter drop-shadow-[0_0_15px_rgba(230,242,255,0.8)] relative z-10">
          HT
        </span>
      </motion.div>

      {/* Center Glowing Line */}
      <motion.div 
        className="absolute top-0 bottom-0 left-1/2 transform -translate-x-1/2 w-[2px] bg-hologram shadow-[0_0_20px_rgba(230,242,255,1)] z-20"
        initial={{ opacity: 1 }}
        animate={{ opacity: stage === 'open' ? 0 : 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

export default EntryDoor;
