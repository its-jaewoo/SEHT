import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import EntryDoor from './components/EntryDoor';
import MainPage from './components/MainPage';

export default function App() {
  const [entered, setEntered] = useState(false);

  return (
    <div className="min-h-screen bg-dark font-sans text-gray-300 selection:bg-hologram selection:text-black">
      <div className="scanline"></div>
      <div className="crt-flicker fixed inset-0 z-40 bg-hologram-dim mix-blend-overlay opacity-10"></div>
      
      <AnimatePresence mode="wait">
        {!entered ? (
          <EntryDoor key="door" onEnter={() => setEntered(true)} />
        ) : (
          <MainPage key="main" />
        )}
      </AnimatePresence>
    </div>
  );
}
