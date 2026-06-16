import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Cpu, Shield, Code, Play } from 'lucide-react';

export default function Hero({ onStartJourney, onStartRuntime }) {
  const [typedText, setTypedText] = useState('');
  const words = ['Linux Kernel', 'Hardware Abstraction Layer', 'Android Runtime', 'Application Framework', 'Native Libraries'];
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const currentWord = words[wordIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentWord.substring(0, typedText.length - 1));
        setTypingSpeed(50);
      }, typingSpeed);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentWord.substring(0, typedText.length + 1));
        setTypingSpeed(100);
      }, typingSpeed);
    }

    if (!isDeleting && typedText === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, wordIndex]);

  return (
    <section className="relative min-h-[75vh] md:min-h-[80vh] flex flex-col items-center justify-center px-4 md:px-8 bg-grid-lines overflow-hidden py-8 md:py-14">
      {/* Background Decorative Circles */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#3DDC84] opacity-[0.03] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600 opacity-[0.03] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Text Area */}
        <div className="lg:col-span-7 text-left space-y-4 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border-emerald-500/30 text-emerald-400 text-sm font-semibold tracking-wider uppercase self-start"
          >
            <Cpu size={14} className="animate-spin" style={{ animationDuration: '4s' }} />
            Interactive Learning Experience
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight font-sans text-white uppercase leading-none"
          >
            Android <br />
            <span className="text-grad-android">Architecture</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base md:text-lg text-gray-300 max-w-xl font-light"
          >
            Understand the inner workings of the world's most popular operating system. Trace actions from click to hardware through interactive animations.
          </motion.p>

          {/* Typewriter text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-8 flex items-center text-[#3DDC84] font-mono font-medium text-base md:text-lg"
          >
            <span>&gt; Discovering the&nbsp;</span>
            <span className="border-r-2 border-[#3DDC84] pr-1 animate-pulse">{typedText}</span>
          </motion.div>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <button
              onClick={onStartJourney}
              className="flex items-center gap-3 px-8 py-4 bg-[#3DDC84] text-black font-semibold rounded-xl hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 hover:scale-105 active:scale-95 group font-sans"
            >
              <Play size={18} fill="black" className="group-hover:translate-x-0.5 transition-transform" />
              Start Journey
            </button>
            <button
              onClick={onStartRuntime}
              className="flex items-center gap-3 px-8 py-4 border border-purple-500/30 bg-purple-600/10 hover:bg-purple-600/20 text-purple-300 font-semibold rounded-xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-purple-500/5 font-sans"
            >
              <Cpu size={18} className="text-purple-400" />
              ART/DVM Runtime
            </button>
            <a
              href="#simulator"
              className="flex items-center gap-3 px-8 py-4 glass-card text-white font-medium rounded-xl hover:bg-white/5 transition-all hover:border-[#3DDC84]/40 hover:scale-105 active:scale-95 font-sans"
            >
              Simulator
            </a>
          </motion.div>

          {/* Small feature bullets */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5 max-w-lg"
          >
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">7+</span>
              <span className="text-xs text-gray-400">Core Layers</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">5+</span>
              <span className="text-xs text-gray-400">Simulators</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">Interactive</span>
              <span className="text-xs text-gray-400">Quiz System</span>
            </div>
          </motion.div>
        </div>

        {/* Interactive Robot Area */}
        <div className="lg:col-span-5 flex justify-center items-center relative min-h-[280px] md:min-h-[360px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: 'spring' }}
            className="relative w-60 h-60 md:w-76 md:h-76 animate-float flex justify-center items-center"
          >
            {/* Pulsing ring in background */}
            <div className="absolute inset-0 rounded-full bg-emerald-500/10 animate-pulse-ring blur-xl" />
            <div className="absolute inset-8 rounded-full border border-emerald-500/20 animate-spin" style={{ animationDuration: '20s' }} />

            {/* Glowing Android Robot SVG */}
            <svg
              className="w-44 h-44 md:w-68 md:h-68 drop-shadow-[0_0_35px_rgba(61,220,132,0.4)] cursor-pointer group"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Antennas */}
              <motion.line
                x1="35" y1="20" x2="28" y2="8"
                stroke="#3DDC84"
                strokeWidth="3.5"
                strokeLinecap="round"
                whileHover={{ rotate: -5, originX: '35px', originY: '20px' }}
              />
              <motion.line
                x1="65" y1="20" x2="72" y2="8"
                stroke="#3DDC84"
                strokeWidth="3.5"
                strokeLinecap="round"
                whileHover={{ rotate: 5, originX: '65px', originY: '20px' }}
              />

              {/* Head */}
              <path
                d="M30 24C30 13.9 38.9 5 49 5C59.1 5 68 13.9 68 24H30Z"
                fill="#3DDC84"
                className="group-hover:fill-emerald-400 transition-colors"
              />

              {/* Eyes */}
              <circle cx="42" cy="14" r="2.5" fill="#0A0A0A" />
              <circle cx="56" cy="14" r="2.5" fill="#0A0A0A" />

              {/* Eye Glow overlay */}
              <circle cx="42" cy="14" r="1.5" fill="#FFFFFF" className="opacity-80" />
              <circle cx="56" cy="14" r="1.5" fill="#FFFFFF" className="opacity-80" />

              {/* Body */}
              <rect
                x="30"
                y="26"
                width="38"
                height="34"
                rx="4"
                fill="#3DDC84"
                className="group-hover:fill-emerald-400 transition-colors"
              />

              {/* Arms */}
              <rect
                x="23"
                y="28"
                width="5"
                height="22"
                rx="2.5"
                fill="#3DDC84"
                className="group-hover:fill-emerald-400 transition-colors origin-top"
                style={{ transformOrigin: '25.5px 28px' }}
              />
              <rect
                x="70"
                y="28"
                width="5"
                height="22"
                rx="2.5"
                fill="#3DDC84"
                className="group-hover:fill-emerald-400 transition-colors origin-top"
                style={{ transformOrigin: '72.5px 28px' }}
              />

              {/* Legs */}
              <rect
                x="38"
                y="61"
                width="6"
                height="12"
                rx="3"
                fill="#3DDC84"
                className="group-hover:fill-emerald-400 transition-colors"
              />
              <rect
                x="54"
                y="61"
                width="6"
                height="12"
                rx="3"
                fill="#3DDC84"
                className="group-hover:fill-emerald-400 transition-colors"
              />

              {/* Tech details overlay */}
              <circle cx="49" cy="43" r="6" stroke="#0A0A0A" strokeWidth="1.5" className="opacity-40 animate-pulse" />
              <path d="M43 43H55M49 37V49" stroke="#0A0A0A" strokeWidth="1" className="opacity-40" />
            </svg>

            {/* Float details around robot */}
            <div className="absolute top-10 right-4 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono rounded-full glow-cyan">
              HAL v2.1
            </div>
            <div className="absolute bottom-12 left-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono rounded-full glow-purple">
              Linux v6.1
            </div>
            <div 
              onClick={onStartRuntime}
              className="absolute top-1/2 -left-12 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono rounded-full glow-purple hover:scale-105 cursor-pointer transition-transform"
            >
              ART Engine
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity cursor-pointer" onClick={onStartJourney}>
        <span className="text-xs uppercase tracking-widest text-gray-400">Scroll down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="p-1 rounded-full border border-gray-500"
        >
          <ArrowDown size={14} className="text-gray-300" />
        </motion.div>
      </div>
    </section>
  );
}
