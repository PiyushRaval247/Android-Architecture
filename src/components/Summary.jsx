import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Smartphone,
  Layers,
  Cpu,
  Settings,
  Database,
  Terminal,
  ArrowRight,
  Workflow
} from 'lucide-react';

const summaryNodes = [
  {
    id: 'user',
    name: '1. User Input',
    icon: Smartphone,
    color: '#3DDC84',
    desc: 'You trigger a touch event on the screen (e.g. tap Play, Send, or Capture).'
  },
  {
    id: 'app',
    name: '2. Application',
    icon: Smartphone,
    color: '#10B981',
    desc: 'App handles the click UI callback listener and prepares a request packet.'
  },
  {
    id: 'framework',
    name: '3. Framework',
    icon: Layers,
    color: '#06B6D4',
    desc: 'System services parse permissions, update displays, and dispatch binder hooks.'
  },
  {
    id: 'runtime',
    name: '4. Runtime & Libs',
    icon: Workflow,
    color: '#3B82F6',
    desc: 'ART runs app DEX code; native C++ libraries compile media buffers.'
  },
  {
    id: 'hal',
    name: '5. HAL Bridge',
    icon: Settings,
    color: '#8B5CF6',
    desc: 'Standardized interfaces bridge high-level APIs to kernel drivers.'
  },
  {
    id: 'kernel',
    name: '6. Linux Kernel',
    icon: Terminal,
    color: '#EC4899',
    desc: 'Kernel allocates resources, schedules processes, and triggers hardware IRQ lines.'
  },
  {
    id: 'hardware',
    name: '7. Hardware',
    icon: Cpu,
    color: '#F43F5E',
    desc: 'Modems, antennas, DAC speakers, and CMOS sensors execute the physical request.'
  }
];

export default function Summary() {
  const [activeNodeId, setActiveNodeId] = useState('user');
  const activeNode = summaryNodes.find((n) => n.id === activeNodeId);
  const NodeIcon = activeNode.icon;

  return (
    <section id="summary" className="py-10 md:py-14 px-4 md:px-8 bg-grid-lines border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-2">
          <h2 className="text-2xl md:text-4xl font-bold font-sans tracking-tight text-white uppercase">
            System Summary
          </h2>
          <p className="text-gray-400 text-sm md:text-base font-light">
            Review the complete data loop. Click on any stage in the flow pipeline to see its key responsibilities in the system.
          </p>
        </div>

        {/* Interactive SVG Flow Pipeline */}
        <div className="max-w-5xl mx-auto glass-card rounded-2xl p-5 border-white/10 mb-6 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[60px] bg-gradient-to-r from-emerald-500/5 to-rose-500/5 blur-xl pointer-events-none" />

          {/* SVG Pipeline */}
          <div className="relative w-full flex flex-col md:flex-row justify-between items-center gap-8 md:gap-4 py-4">
            {/* SVG Connecting Path line (Desktop only) */}
            <svg className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-2 w-full hidden md:block pointer-events-none" viewBox="0 0 800 10" fill="none">
              <path d="M 10 5 Q 400 5 790 5" stroke="rgba(255,255,255,0.08)" strokeWidth="4" strokeLinecap="round" />
              {/* Pulsing signal dot running along the path */}
              <motion.circle
                initial={{ cx: 10 }}
                cy="5"
                r="4"
                fill="#3DDC84"
                className="glow-green"
                animate={{ cx: [10, 790, 10] }}
                transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
              />
            </svg>

            {/* Pipeline nodes */}
            {summaryNodes.map((node, index) => {
              const Icon = node.icon;
              const isActive = activeNodeId === node.id;

              return (
                <div key={node.id} className="flex flex-col items-center gap-3 relative z-10">
                  <motion.button
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveNodeId(node.id)}
                    className="w-11 h-11 rounded-full border-2 flex items-center justify-center transition-all shadow-lg select-none"
                    style={{
                      borderColor: isActive ? node.color : 'rgba(255,255,255,0.1)',
                      backgroundColor: isActive ? `${node.color}15` : '#121212',
                      boxShadow: isActive ? `0 0 20px ${node.color}33` : 'none'
                    }}
                  >
                    <Icon
                      size={18}
                      style={{ color: isActive ? node.color : '#6B7280' }}
                    />
                  </motion.button>
                  <span className={`text-[10px] uppercase font-mono tracking-wider font-bold ${isActive ? 'text-white' : 'text-gray-500'}`}>
                    {node.id}
                  </span>

                  {/* Arrow for mobile view */}
                  {index < summaryNodes.length - 1 && (
                    <ArrowRight className="text-gray-700 rotate-90 md:rotate-0 mt-2 md:hidden" size={16} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Stage Detail Panel */}
        <div className="max-w-2xl mx-auto">
          <motion.div
            key={activeNodeId}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="glass-card rounded-2xl p-5 text-center border-white/10 shadow-xl"
          >
            <div className="flex flex-col items-center gap-3">
              <div
                className="p-3 rounded-full border"
                style={{
                  borderColor: `${activeNode.color}30`,
                  backgroundColor: `${activeNode.color}10`,
                  color: activeNode.color,
                  boxShadow: `0 0 20px ${activeNode.color}15`
                }}
              >
                <NodeIcon size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold font-sans text-white">{activeNode.name}</h3>
                <p className="text-gray-400 text-xs md:text-sm font-light mt-2 max-w-md leading-relaxed mx-auto">
                  {activeNode.desc}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
