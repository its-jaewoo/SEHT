import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, X } from 'lucide-react';

type Facility = {
  name: string;
  image: string;
  info: string;
  rule: string;
};

type Location = {
  id: string;
  name: string;
  x: number;
  y: number;
  facilities: Facility[];
};

const locations: Location[] = [
  {
    id: '2f',
    name: '2F',
    x: 35,
    y: 30,
    facilities: [
      {
        name: '기관실',
        image: 'https://igx.kr/d/6T/w/1',
        info: '피쿼드 기지의 심장. 움직일 수 있는 원동력.',
        rule: '매일 한번 특정 레버를 당길 것. 전날과 같은 사람이 당기는 것을 금함.'
      }
    ]
  },
  {
    id: '1f',
    name: '1F',
    x: 60,
    y: 40,
    facilities: [
      {
        name: '갑판',
        image: 'https://igx.kr/d/6T/w/0',
        info: '평범한 갑판. 끝 없는 지평선을 구경할 수 있다.',
        rule: '없음'
      },
      {
        name: '휴게실',
        image: 'https://igx.kr/d/6T/w/12',
        info: '직원들이 쉴 수 있는 공간.',
        rule: '자판기에는 돈 대신 머리카락이나 손톱을 제출할 것'
      }
    ]
  },
  {
    id: 'b1f',
    name: 'B1F',
    x: 37,
    y: 50,
    facilities: [
      {
        name: '식당',
        image: 'https://igx.kr/d/6T/w/7',
        info: '피쿼드호의 하나뿐인 식당. 사람 대신 알 수 없는 배급기가 매일 음식을 제공한다.',
        rule: '배급기 앞에서 10초 대기. 식판이 내려오지 않는다면, 줄을 처음부터 다시 설 것. 나올 때까지 이를 반복할 것.'
      },
      {
        name: '의무실',
        image: 'https://igx.kr/d/6T/w/9',
        info: '직원들의 건강을 책임지는 시설.',
        rule: '의무실에서는 음주 하지 말 것.'
      },
      {
        name: '더미저장실',
        image: 'https://igx.kr/d/6T/w/2',
        info: '사냥팀의 더미들을 보관하는 시설.',
        rule: '죽어있는 생물은 이곳을 출입하거나, 출입시키지 말 것.'
      },
      {
        name: '숙소',
        image: 'https://igx.kr/d/6T/w/6',
        info: '직원들이 생활하고 자는 시설.',
        rule: '밤 12시 이후부턴 숙소 내에서의 냄새가 심한 음식을 섭취하지 말 것. 휴게실 가서 취식을 권장.'
      }
    ]
  },
  {
    id: 'b2f',
    name: 'B2F',
    x: 58,
    y: 65,
    facilities: [
      {
        name: '전력실',
        image: 'https://igx.kr/d/6T/w/10',
        info: '기지 전체에 보급되는 전기가 생산되는 시설.',
        rule: '발전기에서 흘러나오는 끈적한 액체를 청소하지 말 것'
      },
      {
        name: '훈련장',
        image: 'https://igx.kr/d/6T/w/11',
        info: '사냥팀의 훈련 시설.',
        rule: '훈련장의 시설을 훼손했을 경우, 큰 소리로 소리지르고 다시 훈련을 재개할 것'
      },
      {
        name: '브리핑룸',
        image: 'https://igx.kr/d/6T/w/4',
        info: '작전의 브리핑을 진행하는 시설.',
        rule: '없음'
      }
    ]
  },
  {
    id: 'b3f',
    name: 'B3F',
    x: 40,
    y: 74,
    facilities: [
      {
        name: '미끼보관실',
        image: 'https://igx.kr/d/6T/w/3',
        info: "'미끼'를 보관하는 시설. 유리벽 너머로 미끼 관찰가능.",
        rule: "피쿼드기지가 '미끼'로 인식 중인 인간에게 나쁘게 대하지 말 것."
      },
      {
        name: '연구실',
        image: 'https://igx.kr/d/6T/w/8',
        info: '해양개체들을 연구하는 시설.',
        rule: '없음'
      }
    ]
  },
  {
    id: 'b4f',
    name: 'B4F',
    x: 59,
    y: 86,
    facilities: [
      {
        name: '사냥터',
        image: 'https://igx.kr/d/6T/w/5',
        info: '해양개체들을 유인해 사냥하는 시설.',
        rule: '사냥 후, 시체는 5할 이상 남겨둘 것. 특정 시간대에 자동으로 사라짐.'
      }
    ]
  }
];

export default function StructureMap() {
  const [activeLoc, setActiveLoc] = useState<Location | null>(null);

  return (
    <motion.div 
      className="w-full max-w-5xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <h2 className="text-3xl font-display text-hologram mb-6 border-b border-hologram/30 pb-2">구조도</h2>
      
      <div className="relative w-full aspect-square bg-iron border-2 border-iron-light rounded-lg overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.5)]">
        {/* Map Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url('https://igx.kr/d/6T/w/13')` }}
        ></div>
        
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,243,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

        {/* Map Points */}
        {locations.map((loc) => (
          <button
            key={loc.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 group z-10"
            style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
            onClick={() => setActiveLoc(loc)}
          >
            <div className="relative flex flex-col items-center">
              <div className="absolute -inset-4 bg-hologram/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <MapPin className="text-hologram w-8 h-8 drop-shadow-[0_0_5px_rgba(0,243,255,0.8)] animate-bounce" />
              <span className="mt-2 px-2 py-1 bg-black/80 border border-hologram/50 text-hologram text-sm font-display whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                {loc.name}
              </span>
            </div>
          </button>
        ))}

        {/* Detail Modal/Overlay */}
        <AnimatePresence>
          {activeLoc && (
            <motion.div 
              className="absolute inset-0 z-20 bg-black/90 p-4 md:p-8 flex flex-col backdrop-blur-sm"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-display text-hologram flex items-center gap-2">
                  <span className="w-2 h-2 bg-hologram rounded-full animate-pulse"></span>
                  {activeLoc.name}
                </h3>
                <button 
                  onClick={() => setActiveLoc(null)}
                  className="text-gray-400 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="flex-grow flex flex-col gap-8 overflow-y-auto pr-2 custom-scrollbar">
                {activeLoc.facilities.map((facility, idx) => (
                  <div key={idx} className="flex flex-col gap-4">
                    <div className="w-full h-48 md:h-64 relative border border-iron-light rounded overflow-hidden flex-shrink-0">
                      <img 
                        src={facility.image} 
                        alt={facility.name} 
                        className="w-full h-full object-cover transition-all duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                        <h4 className="text-xl font-bold text-white">{facility.name}</h4>
                      </div>
                    </div>
                    
                    <div className="bg-iron/50 border border-iron-light p-4 rounded flex-grow flex flex-col gap-3">
                      <div>
                        <span className="text-sm text-hologram/70 font-bold uppercase tracking-widest border-b border-hologram/20 pb-1 mr-2">정보</span>
                        <span className="text-gray-300 font-sans leading-relaxed">{facility.info}</span>
                      </div>
                      <div>
                        <span className="text-sm text-red-400/70 font-bold uppercase tracking-widest border-b border-red-400/20 pb-1 mr-2">규칙</span>
                        <span className="text-gray-300 font-sans leading-relaxed">{facility.rule}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
