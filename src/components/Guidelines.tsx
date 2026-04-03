import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const items = [
  { 
    id: 'se', 
    title: '해양개체란?', 
    content: [
      '- SE(Sea Entity)로도 불림.',
      '- 바다 밑에서 끊임없이 올라오는 괴수들을 통칭.',
      '- 내륙까지 이동할 경우, 큰 피해를 초래할 수 있으므로 미리 처리해야할 필요 있음.',
      '- 크기 또는 위험성에 따라 소형<중형<대형<초대형 으로 구분'
    ]
  },
  { 
    id: 'seht', 
    title: 'SEHT란?', 
    content: [
      "- Sea Entity Hunting Team, 일명 '세트'",
      '- 외부에는 알려지지 않은 조직.'
    ]
  },
  { 
    id: 'pequod', 
    title: '피쿼드기지란?', 
    content: [
      '- SEHT의 태평양 기지.',
      '- 기지 전체가 하나의 거대한 해양개체(SE)',
      '- 이동이 가능한 수중 이동 기지'
    ]
  },
  { 
    id: 'wave', 
    title: '개체파도량이란?', 
    content: [
      '- 해저에서 올라오는 에너지량을 측정해 구분한 단위.',
      '- 풍랑 < 너울 < 쇄파 < 거대파 < 쓰나미',
      '- 더 높은 단위일수록 위험 개체의 등장확률 상승'
    ]
  },
  { 
    id: 'relic', 
    title: '성유물이란?', 
    content: [
      '- 신비로 힘을 가진 장비품.',
      '- 매우 희귀하고 제작 과정 역시 불명.',
      '- 내륙에서 조달해옴.',
      '- 피쿼드기지의 경우, 사냥팀에게만 1인당 1개씩 지급.'
    ]
  },
];

export default function Guidelines() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <motion.div 
      className="w-full max-w-4xl mx-auto flex flex-col gap-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <h2 className="text-3xl font-display text-hologram mb-6 border-b border-hologram/30 pb-2">기지정보</h2>
      
      {items.map((item) => (
        <div key={item.id} className="border border-iron-light bg-iron/50 overflow-hidden">
          <button
            onClick={() => toggle(item.id)}
            className="w-full flex items-center justify-between p-6 text-left hover:bg-iron transition-colors focus:outline-none"
          >
            <span className="text-xl font-bold text-white tracking-wide">{item.title}</span>
            <motion.div
              animate={{ rotate: openId === item.id ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="text-hologram w-6 h-6" />
            </motion.div>
          </button>
          
          <AnimatePresence>
            {openId === item.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <div className="p-6 pt-0 border-t border-iron-light/50 text-gray-400 font-mono leading-relaxed bg-black/30">
                  <div className="flex items-start gap-4">
                    <div className="flex flex-col gap-2">
                      {item.content.map((line, idx) => (
                        <p key={idx} className={idx === 0 ? "mt-4" : ""}>{line}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </motion.div>
  );
}
