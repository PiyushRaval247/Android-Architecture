import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import ArchitectureOverview from './components/ArchitectureOverview';
import ButtonClickJourney from './components/ButtonClickJourney';
import DeviceSimulator from './components/DeviceSimulator';
import LayerDeepDive from './components/LayerDeepDive';
import Quiz from './components/Quiz';
import Summary from './components/Summary';
import Footer from './components/Footer';
import RuntimeDetail from './components/RuntimeDetail';
import { Cpu, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [activeAnchor, setActiveAnchor] = useState('#home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentView, setCurrentView] = useState('home');

  // Scroll spy to active nav indicators
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['overview', 'journey', 'simulator', 'deepdive', 'quiz', 'summary'];
      const scrollPos = window.scrollY + 200;

      if (window.scrollY < 200) {
        setActiveAnchor('#home');
        return;
      }

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveAnchor(`#${section}`);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    if (currentView !== 'home') {
      setCurrentView('home');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else if (id === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const navItems = [
    { name: 'Overview', id: 'overview' },
    { name: 'Journey', id: 'journey' },
    { name: 'Simulator', id: 'simulator' },
    { name: 'Deep Dive', id: 'deepdive' },
    { name: 'Quiz', id: 'quiz' }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-gray-100 font-sans antialiased overflow-x-hidden selection:bg-[#3DDC84] selection:text-black">
      {/* Floating Glassmorphism Navigation Bar */}
      <header className="sticky top-0 z-50 w-full bg-[#0A0A0A]/75 backdrop-blur-md border-b border-white/5 px-6 md:px-12 py-4 flex items-center justify-between">
        {/* Brand/Logo */}
        <div
          onClick={() => {
            setCurrentView('home');
            scrollToSection('home');
          }}
          className="flex items-center gap-2.5 cursor-pointer hover:opacity-90 select-none group"
        >
          <div className="p-2 bg-[#3DDC84]/15 border border-[#3DDC84]/30 rounded-xl text-[#3DDC84] glow-green group-hover:scale-105 transition-transform">
            <Cpu size={20} className="group-hover:rotate-45 transition-transform" />
          </div>
          <span className="font-sans font-bold text-sm md:text-base tracking-widest text-white uppercase">
            Android Architecture
          </span>
        </div>

        {/* Desktop Navigation Link Menu */}
        <nav className="hidden md:flex items-center gap-1.5 p-1 rounded-xl bg-white/5 border border-white/5">
          {navItems.map((item) => {
            const isActive = currentView === 'home' && activeAnchor === `#${item.id}`;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentView('home');
                  scrollToSection(item.id);
                }}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all select-none ${
                  isActive
                    ? 'bg-[#3DDC84] text-black font-extrabold shadow shadow-emerald-500/10'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.name}
              </button>
            );
          })}

          <button
            onClick={() => {
              setCurrentView('runtime');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all select-none ${
              currentView === 'runtime'
                ? 'bg-purple-600 text-white font-extrabold shadow shadow-purple-500/20'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-purple-500/20'
            }`}
          >
            ART/DVM Runtime
          </button>
        </nav>

        {/* Mobile menu triggers */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg border border-white/10 hover:bg-white/5 text-gray-400 hover:text-white"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden fixed top-[69px] inset-x-0 bg-[#0A0A0A]/95 border-b border-white/10 backdrop-blur-lg z-40 p-6 flex flex-col gap-4 shadow-xl"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentView('home');
                  scrollToSection(item.id);
                }}
                className={`w-full py-3 text-left font-semibold text-sm uppercase tracking-widest border-b border-white/5 ${
                  currentView === 'home' && activeAnchor === `#${item.id}` ? 'text-[#3DDC84]' : 'text-gray-400 hover:text-white'
                }`}
              >
                {item.name}
              </button>
            ))}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setCurrentView('runtime');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`w-full py-3 text-left font-semibold text-sm uppercase tracking-widest border-b border-white/5 ${
                currentView === 'runtime' ? 'text-purple-400 font-extrabold' : 'text-gray-400 hover:text-white'
              }`}
            >
              ART/DVM Runtime
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content grid */}
      <main className="flex-grow">
        {currentView === 'home' ? (
          <>
            {/* Hero Area */}
            <Hero 
              onStartJourney={() => scrollToSection('overview')} 
              onStartRuntime={() => {
                setCurrentView('runtime');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }} 
            />

            {/* 7 Layer overview stack */}
            <ArchitectureOverview />

            {/* Live step flow visualizer */}
            <ButtonClickJourney />

            {/* Smartphone Simulator */}
            <DeviceSimulator />

            {/* Deep dive spec tabs */}
            <LayerDeepDive 
              onNavigateRuntime={() => {
                setCurrentView('runtime');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }} 
            />

            {/* Assessment Module */}
            <Quiz />

            {/* Flow summary SVG */}
            <Summary />
          </>
        ) : (
          <RuntimeDetail 
            onBack={() => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }} 
          />
        )}
      </main>

      {/* Developer Footer */}
      <Footer />
    </div>
  );
}
