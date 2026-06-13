import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Gamepad2,
  CheckCircle,
  XCircle,
  HelpCircle,
  Award,
  RefreshCw,
  Info
} from 'lucide-react';

const gameItems = [
  { id: 'whatsapp', name: 'WhatsApp', correctLayer: 'Applications', desc: 'A social chat application run by users.' },
  { id: 'act_mgr', name: 'Activity Manager', correctLayer: 'Application Framework', desc: 'Framework manager controlling app lifecycles.' },
  { id: 'pkg_mgr', name: 'Package Manager', correctLayer: 'Application Framework', desc: 'Exposes application manifest details and query interfaces.' },
  { id: 'gc', name: 'Garbage Collector', correctLayer: 'Android Runtime (ART)', desc: 'Engine recycling memory blocks dynamically.' },
  { id: 'sqlite', name: 'SQLite Engine', correctLayer: 'Native C/C++ Libraries', desc: 'Embedded SQL database utility for persistent storage.' },
  { id: 'cam_hal', name: 'Camera HAL', correctLayer: 'Hardware Abstraction Layer (HAL)', desc: 'Bridge connecting framework requests to camera driver.' },
  { id: 'aud_hal', name: 'Audio HAL', correctLayer: 'Hardware Abstraction Layer (HAL)', desc: 'Bridge translating PCM streaming frames to driver channels.' },
  { id: 'binder', name: 'Binder Driver', correctLayer: 'Linux Kernel', desc: 'Kernel driver routing IPC messages between isolated sandboxes.' },
  { id: 'scheduler', name: 'Process Scheduler', correctLayer: 'Linux Kernel', desc: 'Distributes CPU workloads to execution threads.' },
  { id: 'cpu', name: 'CPU (ARM64)', correctLayer: 'Hardware Layer', desc: 'Physical silicon chips executing binary instruction sets.' },
  { id: 'wifi_ant', name: 'WiFi Antenna', correctLayer: 'Hardware Layer', desc: 'Physical wireless transceiver generating high-frequency radio waves.' },
  { id: 'chrome', name: 'Chrome Browser', correctLayer: 'Applications', desc: 'User-installed web browser app rendering external pages.' }
];

const layers = [
  'Applications',
  'Application Framework',
  'Android Runtime (ART)',
  'Native C/C++ Libraries',
  'Hardware Abstraction Layer (HAL)',
  'Linux Kernel',
  'Hardware Layer'
];

export default function Playground() {
  const [items, setItems] = useState(gameItems);
  const [score, setScore] = useState(0);
  const [placedItems, setPlacedItems] = useState({}); // itemId: targetLayer
  const [activeDragItem, setActiveDragItem] = useState(null);
  const [selectedTapItem, setSelectedTapItem] = useState(null); // Mobile tap selector
  const [hint, setHint] = useState('');
  const [feedback, setFeedback] = useState({ show: false, correct: false, text: '' });

  const totalPossible = gameItems.length;
  const progressPercent = Math.round((Object.keys(placedItems).length / totalPossible) * 100);

  // Drag and Drop handlers
  const handleDragStart = (e, item) => {
    setActiveDragItem(item);
    e.dataTransfer.setData('text/plain', item.id);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, layerName) => {
    e.preventDefault();
    const itemId = e.dataTransfer.getData('text/plain');
    const item = items.find((i) => i.id === itemId);
    if (!item) return;

    evaluatePlacement(item, layerName);
  };

  // Mobile Tap Handler
  const handleItemTap = (item) => {
    if (placedItems[item.id]) return; // Already solved
    setSelectedTapItem(item);
    setHint(`Tap one of the layers below to place "${item.name}"`);
  };

  const handleLayerTap = (layerName) => {
    if (!selectedTapItem) return;
    evaluatePlacement(selectedTapItem, layerName);
    setSelectedTapItem(null);
  };

  const evaluatePlacement = (item, targetLayer) => {
    if (placedItems[item.id]) return; // Already placed

    if (item.correctLayer === targetLayer) {
      setPlacedItems((prev) => ({ ...prev, [item.id]: targetLayer }));
      setScore((prev) => prev + 10);
      setHint('');
      showFeedback(true, `Correct! ${item.name} is part of the ${targetLayer} layer.`);
    } else {
      setHint(`Hint: ${item.desc}`);
      showFeedback(false, `Oops! ${item.name} does not belong to the ${targetLayer} layer.`);
    }
  };

  const showFeedback = (correct, text) => {
    setFeedback({ show: true, correct, text });
    setTimeout(() => {
      setFeedback((prev) => ({ ...prev, show: false }));
    }, 3500);
  };

  const resetGame = () => {
    setPlacedItems({});
    setScore(0);
    setHint('');
    setSelectedTapItem(null);
    setFeedback({ show: false, correct: false, text: '' });
  };

  return (
    <section id="playground" className="py-20 px-4 md:px-8 bg-grid-lines border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold font-sans tracking-tight text-white uppercase flex items-center justify-center gap-3">
            <Gamepad2 className="text-[#3DDC84]" size={36} />
            Architecture Playground
          </h2>
          <p className="text-gray-400 text-lg font-light">
            Match the modules to their correct Android Architecture layers. Drag-and-drop on desktop, or tap the card and click a layer on mobile.
          </p>
        </div>

        {/* Game Stats */}
        <div className="flex flex-wrap items-center justify-between gap-4 max-w-5xl mx-auto mb-8 p-4 glass-card rounded-xl border-white/10">
          <div className="flex items-center gap-4">
            <div>
              <span className="text-xs text-gray-500 font-mono font-semibold">SCORE</span>
              <h3 className="text-2xl font-bold text-[#3DDC84] font-sans">{score} pts</h3>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div>
              <span className="text-xs text-gray-500 font-mono font-semibold">PROGRESS</span>
              <h3 className="text-lg font-bold text-white font-mono">
                {Object.keys(placedItems).length} / {totalPossible} Solved
              </h3>
            </div>
          </div>

          <div className="flex-grow max-w-xs h-3 bg-white/5 rounded-full overflow-hidden border border-white/10 mx-4">
            <motion.div
              animate={{ width: `${progressPercent}%` }}
              className="h-full bg-gradient-to-r from-[#3DDC84] to-cyan-400"
            />
          </div>

          <button
            onClick={resetGame}
            className="flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-lg border border-white/10 hover:bg-white/5 active:scale-95 text-gray-300 hover:text-white"
          >
            <RefreshCw size={14} />
            Reset Game
          </button>
        </div>

        {/* Feedback Alert Panel */}
        <div className="max-w-5xl mx-auto h-16 relative mb-6">
          <AnimatePresence>
            {feedback.show && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`absolute inset-0 rounded-xl border p-4 flex items-center gap-3 text-sm font-sans font-semibold ${
                  feedback.correct
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                    : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                }`}
              >
                {feedback.correct ? <CheckCircle size={18} /> : <XCircle size={18} />}
                <span>{feedback.text}</span>
              </motion.div>
            )}
            {!feedback.show && hint && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 flex items-center gap-3 text-sm text-blue-400 font-sans"
              >
                <Info size={18} />
                <span>{hint}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Main Grid: Left (Card Bin), Right (Layer Slots) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          {/* Component Badges Deck (Left column) */}
          <div className="lg:col-span-5 glass-card rounded-2xl p-6 border-white/10 min-h-[400px]">
            <h3 className="text-xs uppercase font-mono font-semibold tracking-widest text-gray-400 mb-6 pb-2 border-b border-white/5">
              Android Modules Bin
            </h3>

            {progressPercent === 100 ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center space-y-4"
              >
                <div className="p-4 bg-[#3DDC84]/20 border border-[#3DDC84]/30 text-[#3DDC84] rounded-full glow-green animate-bounce">
                  <Award size={40} />
                </div>
                <h4 className="text-xl font-bold font-sans text-white">Full Stack Master!</h4>
                <p className="text-gray-400 text-xs max-w-xs leading-relaxed">
                  Congratulations! You mapped all modules to their correct places in the Android Architecture Stack.
                </p>
                <button
                  onClick={resetGame}
                  className="px-6 py-2.5 bg-[#3DDC84] text-black font-semibold rounded-lg hover:bg-emerald-400 transition-colors"
                >
                  Play Again
                </button>
              </motion.div>
            ) : (
              <div className="flex flex-wrap gap-3">
                {items.map((item) => {
                  const isPlaced = placedItems[item.id] !== undefined;
                  const isSelected = selectedTapItem?.id === item.id;

                  return (
                    <motion.div
                      key={item.id}
                      draggable={!isPlaced}
                      onDragStart={(e) => handleDragStart(e, item)}
                      onClick={() => handleItemTap(item)}
                      whileHover={{ scale: isPlaced ? 1 : 1.05 }}
                      whileTap={{ scale: isPlaced ? 1 : 0.95 }}
                      className={`px-4 py-2.5 rounded-lg border text-xs font-semibold font-sans transition-all select-none ${
                        isPlaced
                          ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500/50 line-through opacity-50 cursor-not-allowed'
                          : isSelected
                          ? 'bg-blue-500/20 border-blue-500 text-blue-400 glow-cyan cursor-pointer scale-105'
                          : 'bg-white/5 border-white/10 text-gray-200 hover:border-white/30 cursor-grab active:cursor-grabbing'
                      }`}
                    >
                      {item.name}
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Target Slots List (Right column) */}
          <div className="lg:col-span-7 space-y-4">
            {layers.map((layerName) => {
              // Get all components correctly placed in this layer
              const matches = Object.entries(placedItems)
                .filter(([_, layer]) => layer === layerName)
                .map(([id]) => items.find((i) => i.id === id))
                .filter(Boolean);

              return (
                <div
                  key={layerName}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, layerName)}
                  onClick={() => handleLayerTap(layerName)}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    selectedTapItem
                      ? 'border-blue-500/40 bg-blue-500/5 hover:bg-blue-500/10 glow-cyan'
                      : 'border-white/10 bg-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2 pb-2 border-b border-white/5">
                    <span className="text-xs uppercase font-mono tracking-wider font-semibold text-gray-400">
                      {layerName} Slot
                    </span>
                    <span className="text-[10px] font-mono text-gray-500 font-semibold">
                      {matches.length} Items Placed
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 min-h-[44px] items-center">
                    {matches.length === 0 ? (
                      <span className="text-xs text-gray-600 font-mono italic select-none">
                        {selectedTapItem ? 'Click here to place' : 'Drag or place items here...'}
                      </span>
                    ) : (
                      matches.map((match) => (
                        <motion.div
                          key={match.id}
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="px-3 py-1.5 rounded bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-semibold font-sans flex items-center gap-1.5"
                        >
                          <CheckCircle size={12} />
                          {match.name}
                        </motion.div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
