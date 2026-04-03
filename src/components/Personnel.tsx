import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

type Team = '전체' | '이스마엘팀' | '에이헤브팀' | '해밍웨이팀' | '미끼';

const personnelData = [
  // 이스마엘팀
  {
    id: 'p1',
    name: '백시온',
    team: '이스마엘팀',
    image: 'https://igx.kr/d/6T/y/2',
    gender: '女', age: 28, role: '팀장',
    ability: '앞서나간 정의 (궤도 변환과 미래 예측이 가능한 쌍권총)'
  },
  {
    id: 'p2',
    name: '정수아',
    team: '이스마엘팀',
    image: 'https://igx.kr/d/6T/y/6',
    gender: '女', age: 26, role: '대원',
    ability: '전속전진이다! (압도적 기동성과 자폭 기능을 갖춘 로켓 부츠)'
  },
  {
    id: 'p3',
    name: '카오리',
    team: '이스마엘팀',
    image: 'https://igx.kr/d/6T/y/7',
    gender: '女', age: 26, role: '대원',
    ability: '치마타노카미 (사용자의 피로 강화하고 조종하는 붉은 카타나)'
  },

  // 에이헤브팀
  {
    id: 'p4',
    name: '라브',
    team: '에이헤브팀',
    image: 'https://igx.kr/d/6T/y/0',
    gender: '男', age: 29, role: '팀장',
    ability: '추억 다이어리 (감정을 대가로 신체를 강화하는 하얀 일기장)'
  },
  {
    id: 'p5',
    name: '레굴루스',
    team: '에이헤브팀',
    image: 'https://igx.kr/d/6T/y/1',
    gender: '男', age: 27, role: '대원',
    ability: '빛이 있으라 (시련을 견뎌내면 소환할 수 있는 하얀 성검)'
  },
  {
    id: 'p6',
    name: '하비에룬',
    team: '에이헤브팀',
    image: 'https://igx.kr/d/6T/y/9',
    gender: '男', age: 24, role: '대원',
    ability: '침묵은 금이다 (침묵할수록 호명한 신체 부위를 크게 강화하는 마스크)'
  },

  // 해밍웨이팀
  {
    id: 'p7',
    name: '신바다',
    team: '해밍웨이팀',
    image: 'https://igx.kr/d/6T/y/3',
    gender: '女', age: 32, role: '팀장',
    ability: '필사즉생 필생즉사 (전투에 적극적일수록 더욱 강해지는 메카닉 건틀릿)'
  },
  {
    id: 'p8',
    name: '엘리아',
    team: '해밍웨이팀',
    image: 'https://igx.kr/d/6T/y/5',
    gender: '女', age: 27, role: '대원',
    ability: '호접지몽 (비행 및 공격 기능을 갖춘 플라즈마 나비 날개)'
  },
  {
    id: 'p9',
    name: '카일',
    team: '해밍웨이팀',
    image: 'https://igx.kr/d/6T/y/8',
    gender: '男', age: 30, role: '대원',
    ability: '최초의 불 (화상을 감수하고 초고온의 불꽃을 다루는 넥타이)'
  },

  // 미끼
  {
    id: 'p10',
    name: '아이리스',
    team: '미끼',
    image: 'https://igx.kr/d/6T/y/4',
    gender: '女', age: 25, role: '미끼',
    ability: '퍼펙트 아이즈 (순간 미래시와 염동력을 다루는 강력한 오드아이)'
  }
];

export default function Personnel() {
  const [activeFilter, setActiveFilter] = useState<Team>('전체');
  const [openId, setOpenId] = useState<string | null>(null);

  const filters: Team[] = ['전체', '이스마엘팀', '에이헤브팀', '해밍웨이팀', '미끼'];

  const filteredData = personnelData.filter(p => activeFilter === '전체' || p.team === activeFilter);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <motion.div 
      className="w-full max-w-6xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 border-b border-hologram/30 pb-4 gap-4">
        <h2 className="text-3xl font-display text-hologram">구성인원</h2>
        
        <div className="flex flex-wrap gap-2">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => { setActiveFilter(f); setOpenId(null); }}
              className={`px-3 py-1 text-sm font-mono border transition-colors ${
                activeFilter === f 
                  ? 'bg-hologram/20 border-hologram text-hologram' 
                  : 'bg-transparent border-iron-light text-gray-400 hover:border-gray-400 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-8">
        <AnimatePresence mode="popLayout">
          {filteredData.map((person) => (
            <motion.div 
              key={person.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="w-full flex flex-col border border-iron-light bg-iron/30 overflow-hidden group"
            >
              <button 
                onClick={() => toggle(person.id)}
                className="w-full relative aspect-[3/1] overflow-hidden focus:outline-none"
              >
                <img 
                  src={person.image} 
                  alt={person.name} 
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                
                <div className="absolute bottom-0 left-0 w-full p-4 md:p-6 flex justify-between items-end">
                  <div className="text-left">
                    <div className="text-hologram/80 font-mono text-sm mb-1 tracking-widest">{person.team}</div>
                    <h3 className="text-2xl md:text-4xl font-display text-white drop-shadow-lg">{person.name}</h3>
                  </div>
                  <motion.div
                    animate={{ rotate: openId === person.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-black/50 p-2 rounded-full border border-white/20 backdrop-blur-sm"
                  >
                    <ChevronDown className="text-white w-6 h-6" />
                  </motion.div>
                </div>
              </button>

              <AnimatePresence>
                {openId === person.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="p-6 md:p-8 border-t border-iron-light bg-black/60 text-gray-300 font-sans leading-relaxed">
                      <div className="flex items-start gap-4">
                        <div className="w-1 h-full min-h-[3rem] bg-hologram"></div>
                        <div className="flex flex-col gap-2">
                          <p>{person.gender === '女' ? '여성' : '남성'} | {person.age}세 | {person.role}</p>
                          <p>{person.ability.replace(' (', ' | ').replace(')', '')}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredData.length === 0 && (
          <div className="text-center py-12 text-gray-500 font-mono">
            NO DATA FOUND
          </div>
        )}
      </div>
    </motion.div>
  );
}
