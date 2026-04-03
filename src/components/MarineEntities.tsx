import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, AlertTriangle, Lock } from 'lucide-react';

type Size = '전체' | '소형' | '중형' | '대형' | '초대형';

const marineEntities = [
  // 소형
  {
    id: 'me1',
    name: '거북이',
    size: '소형',
    image: 'https://igx.kr/d/6T/z/0',
    comment: '돌아가는 길이 가장 빠른 길이라고들 하더라. 난 반댄데.'
  },
  {
    id: 'me2',
    name: '날치',
    size: '소형',
    image: 'https://igx.kr/d/6T/z/2',
    comment: '날개달린 해양생물이라. 조물주가 뭐 잘못 만든거 아니야?'
  },
  {
    id: 'me3',
    name: '따개비',
    size: '소형',
    image: 'https://igx.kr/d/6T/z/5',
    comment: '벽에 딱 붙어서 침 뱉는 꼴이 어렸을 적 우리 동네 양아치랑 똑같네.'
  },
  {
    id: 'me4',
    name: '조개',
    size: '소형',
    image: 'https://igx.kr/d/6T/z/11',
    comment: '저거 생긴 건 맛있어보이는데, 입 벌리면... 윽...'
  },

  // 중형
  {
    id: 'me5',
    name: '곰치',
    size: '중형',
    image: 'https://igx.kr/d/6T/z/1',
    comment: '이빨 많은 것 좀 봐. 으으... 우리 엄마 머리빗도 저거보단 덜 촘촘하겠다.'
  },
  {
    id: 'me6',
    name: '대왕문어',
    size: '중형',
    image: 'https://igx.kr/d/6T/z/4',
    comment: '나 저거 먹을래. 위험하다고? 내가 먹어보고 확인해볼게.'
  },
  {
    id: 'me7',
    name: '청새치',
    size: '중형',
    image: 'https://igx.kr/d/6T/z/12',
    comment: '가끔씩 배에 구멍이 뚫려서 오는 사냥팀이 있다면, 보통 얘랑 격렬한 포옹을 해서 그런거야.'
  },
  {
    id: 'me8',
    name: '피라냐',
    size: '중형',
    image: 'https://igx.kr/d/6T/z/14',
    comment: '피라냐는 식욕이 많아. 얼마나 먹고 싶으면 아가리도 2개나 만들었겠어.'
  },

  // 대형
  {
    id: 'me9',
    name: '대왕고래',
    size: '대형',
    image: 'https://igx.kr/d/6T/z/3',
    comment: '몸집도 입도 큰 녀석이, 치사하게 섬광도 쓴단 말이지... 치졸하기는.'
  },
  {
    id: 'me10',
    name: '바다악어',
    size: '대형',
    image: 'https://igx.kr/d/6T/z/8',
    comment: '아가리에 머리 넣는 묘기 얘한테는 못하겠네. 머리카락 다 타겠다.'
  },
  {
    id: 'me11',
    name: '백상아리',
    size: '대형',
    image: 'https://igx.kr/d/6T/z/9',
    comment: '얘네는 분노조절이 잘 안되나?'
  },
  {
    id: 'me12',
    name: '벨루가',
    size: '대형',
    image: 'https://igx.kr/d/6T/z/10',
    comment: '기지에 벨루가 팬클럽 있는거 아냐? 워낙 잘생겨서...'
  },

  // 초대형
  { id: 'me13', name: '레비아탄', size: '초대형', image: 'https://igx.kr/d/6T/z/6', comment: '바다의 왕에게 머리를 조아릴지어다.' },
  { id: 'me14', name: '메갈로돈', size: '초대형', image: 'https://igx.kr/d/6T/z/7', comment: '바다의 분노에는 이유가 없다.' },
  { id: 'me15', name: '크라켄', size: '초대형', image: 'https://igx.kr/d/6T/z/13', comment: '가라앉을지어다.' },
];

const forbiddenEntities = [
  { id: 'me13', name: '레비아탄', size: '초대형', image: 'https://igx.kr/d/6T/z/6', comment: '열람이 금지되어 있습니다.' },
  { id: 'me14', name: '메갈로돈', size: '초대형', image: 'https://igx.kr/d/6T/z/7', comment: '열람이 금지되어 있습니다.' },
  { id: 'me15', name: '크라켄', size: '초대형', image: 'https://igx.kr/d/6T/z/13', comment: '열람이 금지되어 있습니다.' },
];

export default function MarineEntities() {
  const [activeFilter, setActiveFilter] = useState<Size>('전체');
  const [openId, setOpenId] = useState<string | null>(null);
  const [showWarning, setShowWarning] = useState(false);
  const [pendingFilter, setPendingFilter] = useState<Size | null>(null);

  const filters: Size[] = ['전체', '소형', '중형', '대형', '초대형'];

  const filteredData = marineEntities.filter(e => {
    if (activeFilter === '전체') return e.size !== '초대형';
    return e.size === activeFilter;
  });

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const handleFilterClick = (f: Size) => {
    if (f === '초대형' && activeFilter !== '초대형') {
      setPendingFilter(f);
      setShowWarning(true);
    } else {
      setActiveFilter(f);
      setOpenId(null);
    }
  };

  const confirmWarning = () => {
    if (pendingFilter) {
      setActiveFilter(pendingFilter);
      setOpenId(null);
    }
    setShowWarning(false);
    setPendingFilter(null);
  };

  const cancelWarning = () => {
    setShowWarning(false);
    setPendingFilter(null);
  };

  return (
    <motion.div 
      className="w-full max-w-6xl mx-auto relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 border-b border-hologram/30 pb-4 gap-4">
        <h2 className="text-3xl font-display text-hologram">해양개체</h2>
        
        <div className="flex flex-wrap gap-2">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => handleFilterClick(f)}
              className={`px-3 py-1 text-sm font-mono border transition-colors ${
                activeFilter === f 
                  ? f === '초대형' ? 'bg-red-500/20 border-red-500 text-red-500' : 'bg-hologram/20 border-hologram text-hologram' 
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
          {filteredData.map((entity) => (
            <motion.div 
              key={entity.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="w-full flex flex-col border border-iron-light bg-iron/30 overflow-hidden group"
            >
              <button 
                onClick={() => toggle(entity.id)}
                className="w-full relative aspect-[3/1] overflow-hidden focus:outline-none"
              >
                <img 
                  src={entity.image} 
                  alt={entity.name} 
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                
                {/* Hazard overlay for large */}
                {(entity.size === '대형' || entity.size === '초대형') && (
                  <div className="absolute inset-0 bg-red-500/10 mix-blend-overlay pointer-events-none"></div>
                )}

                <div className="absolute bottom-0 left-0 w-full p-4 md:p-6 flex justify-between items-end">
                  <div className="text-left">
                    <div className={`font-mono text-sm mb-1 tracking-widest px-2 py-0.5 inline-block border ${
                      entity.size === '초대형' ? 'border-red-500 text-red-500 bg-red-500/20 animate-pulse' :
                      entity.size === '대형' ? 'border-orange-500 text-orange-500 bg-orange-500/20' :
                      'border-hologram/50 text-hologram/80 bg-black/50'
                    }`}>
                      CLASS: {entity.size}
                    </div>
                    <h3 className="text-2xl md:text-4xl font-display text-white drop-shadow-lg mt-2">{entity.name}</h3>
                  </div>
                  <motion.div
                    animate={{ rotate: openId === entity.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-black/50 p-2 rounded-full border border-white/20 backdrop-blur-sm"
                  >
                    <ChevronDown className="text-white w-6 h-6" />
                  </motion.div>
                </div>
              </button>

              <AnimatePresence>
                {openId === entity.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="p-6 md:p-8 border-t border-iron-light bg-black/60 text-gray-300 font-sans leading-relaxed">
                      <div className="flex items-start gap-4">
                        <div className={`w-1 h-full min-h-[3rem] ${
                          entity.size === '대형' || entity.size === '초대형' ? 'bg-red-500' : 'bg-hologram'
                        }`}></div>
                        <div>
                          <h4 className={`font-mono text-sm mb-2 uppercase tracking-widest ${
                            entity.size === '대형' || entity.size === '초대형' ? 'text-red-500' : 'text-hologram'
                          }`}>Entity Data</h4>
                          <p>{entity.comment}</p>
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

      {/* Forbidden Entities Section */}
      {(activeFilter === '전체') && (
        <div className="mt-12 pt-8 border-t border-hologram/30">
          <h3 className="text-2xl font-display text-red-500 mb-6 flex items-center gap-2">
            <AlertTriangle className="w-6 h-6" />
            초대형 개체 (열람 금지)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {forbiddenEntities.map(entity => (
              <div key={entity.id} className="border border-red-500/30 bg-red-950/20 p-6 rounded-lg relative overflow-hidden group">
                <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/noise/400/400')] opacity-5 mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent"></div>
                
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mb-4">
                    <Lock className="w-8 h-8 text-red-500" />
                  </div>
                  <div className="font-mono text-xs text-red-500/70 mb-2 tracking-widest border border-red-500/30 px-2 py-0.5 rounded">CLASS: {entity.size}</div>
                  <h4 className="text-xl font-display text-white mb-3">{entity.name}</h4>
                  <p className="text-red-400/80 font-mono text-sm">{entity.comment}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Warning Modal */}
      <AnimatePresence>
        {showWarning && (
          <motion.div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="bg-iron border-2 border-red-500 p-8 max-w-md w-full text-center shadow-[0_0_30px_rgba(239,68,68,0.3)]"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
            >
              <div className="text-red-500 mb-6 flex flex-col items-center">
                <AlertTriangle className="w-16 h-16 mb-4 animate-pulse" />
                <h3 className="text-2xl font-display mb-2 tracking-wider">WARNING</h3>
                <p className="font-sans text-gray-300 mt-2 leading-relaxed">
                  열람 시 정신적인 부작용이<br/>발생할 수 있습니다.<br/><br/>열람하시겠습니까?
                </p>
              </div>
              <div className="flex justify-center gap-4 font-mono mt-8">
                <button 
                  onClick={cancelWarning}
                  className="px-6 py-2 border border-gray-500 text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmWarning}
                  className="px-6 py-2 bg-red-500/20 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                >
                  Enter
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
