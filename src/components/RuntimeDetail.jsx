import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Cpu, Shield, Code, Play, RefreshCw, Plus, 
  Trash2, Zap, BatteryCharging, HardDrive, FileCode, CheckCircle 
} from 'lucide-react';

export default function RuntimeDetail({ onBack }) {
  // --- Pipeline Visualizer State ---
  const [activeStep, setActiveStep] = useState(0);
  const pipelineSteps = [
    {
      title: "Java/Kotlin Source",
      description: "Developers write standard readable Java or Kotlin source code (.java or .kt).",
      icon: Code,
      codeTitle: "source_code.kt",
      code: `fun calculateSum(a: Int, b: Int): Int {\n    val result = a + b\n    return result\n}`
    },
    {
      title: "Java Compiler (javac)",
      description: "The javac (or kotlinc) compiler compiles source files into Java Bytecode class files.",
      icon: FileCode,
      codeTitle: "Calculator.class (JVM Bytecode)",
      code: `// Stack-based instructions\n0: iload_1     // Load parameter 'a' on stack\n1: iload_2     // Load parameter 'b' on stack\n2: iadd        // Pop 2 values, add, push result\n3: ireturn     // Return top of stack`
    },
    {
      title: "D8 Dexer Compiler",
      description: "The Android D8 tool compiles JVM class bytecode into optimized Dalvik Executable (.dex) code.",
      icon: Cpu,
      codeTitle: "classes.dex (Dalvik Bytecode)",
      code: `// Register-based instructions\nadd-int v0, v1, v2   // Add registers v1 and v2, store in v0\nreturn v0            // Return contents of register v0`
    },
    {
      title: "ART VM Execution",
      description: "Android Runtime (ART) loads classes.dex, compiling and running the register-based bytecode.",
      icon: Zap,
      codeTitle: "Runtime Native Code (ARM)",
      code: `// Translated Machine Instructions\nADD R0, R1, R2      ; R0 = R1 + R2\nBX LR               ; Return to caller`
    }
  ];

  // --- VM Comparison State ---
  const vmFeatures = [
    {
      feature: "Compilation Type",
      dalvik: "Just-In-Time (JIT) compilation only. Compiles bytecode to machine code each time the app runs.",
      art: "Ahead-of-Time (AOT) + JIT with Profile-Guided Optimization (PGO). Compiles hot paths to native code.",
      highlight: "ART is up to 2x faster"
    },
    {
      feature: "Garbage Collection (GC)",
      dalvik: "Single-phase stop-the-world. App pauses twice per GC cycle (once to mark, once to sweep), causing stutters.",
      art: "Concurrent, multi-phase collector. Pauses are highly reduced, typically taking less than 2-3 milliseconds.",
      highlight: "90% fewer frame drops"
    },
    {
      feature: "Battery & Performance",
      dalvik: "Higher CPU usage during runtime because bytecode must be interpreted/compiled continuously.",
      art: "Lower runtime CPU overhead since heavy native compilation happens idle/overnight. Saves active battery.",
      highlight: "Improved battery life"
    },
    {
      feature: "App Installation",
      dalvik: "Very fast installation. Minimal processing of .apk files at install time.",
      art: "Slower installation/first-boot initially, but cached profiles optimize this to compile only hot paths.",
      highlight: "Compact storage footprints"
    }
  ];

  // --- Garbage Collection Sandbox State ---
  const [nodes, setNodes] = useState([
    { id: 1, label: 'GC Root', x: 100, y: 70, isRoot: true, isReachable: true, gcState: 'idle' },
    { id: 2, label: 'ActivityRef', x: 230, y: 70, isRoot: false, isReachable: true, gcState: 'idle' },
    { id: 3, label: 'TextView', x: 360, y: 50, isRoot: false, isReachable: true, gcState: 'idle' },
    { id: 4, label: 'BitmapData', x: 360, y: 120, isRoot: false, isReachable: true, gcState: 'idle' },
    { id: 5, label: 'LeakedContext', x: 200, y: 220, isRoot: false, isReachable: false, gcState: 'idle' },
    { id: 6, label: 'AbandonedTask', x: 330, y: 220, isRoot: false, isReachable: false, gcState: 'idle' },
  ]);
  const [gcStatus, setGcStatus] = useState('idle'); // 'idle' | 'marking' | 'sweeping' | 'done'
  const [reclaimedBytes, setReclaimedBytes] = useState(0);

  const allocateNode = () => {
    // Prevent adding too many nodes to keep visualization neat
    if (nodes.length >= 10) return;
    
    const id = Date.now();
    const isReachable = Math.random() > 0.4;
    const x = 150 + Math.random() * 200;
    const y = 80 + Math.random() * 140;
    
    // Choose labels based on reachability
    const labels = isReachable 
      ? ['ButtonView', 'NetworkCallback', 'DatabaseHelper', 'ImageCache']
      : ['UnusedString', 'OrphanedListener', 'ClosedCursor', 'TempObject'];
    const label = labels[Math.floor(Math.random() * labels.length)];

    setNodes(prev => [...prev, {
      id,
      label,
      x,
      y,
      isRoot: false,
      isReachable,
      gcState: 'idle'
    }]);
    setGcStatus('idle');
  };

  const triggerGC = () => {
    if (gcStatus !== 'idle') return;

    // Phase 1: Marking (highlighting reachable in green and unreachable in red)
    setGcStatus('marking');
    setNodes(prev => prev.map(node => ({
      ...node,
      gcState: 'marking'
    })));

    // Phase 2: Sweeping (fading out unreachable nodes after 2 seconds)
    setTimeout(() => {
      setGcStatus('sweeping');
      setNodes(prev => prev.map(node => ({
        ...node,
        gcState: 'sweeping'
      })));

      // Phase 3: Final sweep cleanup and bytes reclaimed calculation
      setTimeout(() => {
        const unreachableCount = nodes.filter(n => !n.isReachable && !n.isRoot).length;
        const reclaimed = unreachableCount * 128; // Simulate 128KB per object
        setReclaimedBytes(prev => prev + reclaimed);
        
        setNodes(prev => prev.filter(n => n.isReachable || n.isRoot).map(node => ({
          ...node,
          gcState: 'idle'
        })));
        setGcStatus('done');
      }, 1500);

    }, 2000);
  };

  const resetSandbox = () => {
    setNodes([
      { id: 1, label: 'GC Root', x: 100, y: 70, isRoot: true, isReachable: true, gcState: 'idle' },
      { id: 2, label: 'ActivityRef', x: 230, y: 70, isRoot: false, isReachable: true, gcState: 'idle' },
      { id: 3, label: 'TextView', x: 360, y: 50, isRoot: false, isReachable: true, gcState: 'idle' },
      { id: 4, label: 'BitmapData', x: 360, y: 120, isRoot: false, isReachable: true, gcState: 'idle' },
      { id: 5, label: 'LeakedContext', x: 200, y: 220, isRoot: false, isReachable: false, gcState: 'idle' },
      { id: 6, label: 'AbandonedTask', x: 330, y: 220, isRoot: false, isReachable: false, gcState: 'idle' },
    ]);
    setGcStatus('idle');
    setReclaimedBytes(0);
  };

  // --- AOT vs JIT Simulator State ---
  const [compilationMode, setCompilationMode] = useState('jit'); // 'jit' | 'aot'
  const [deviceCharging, setDeviceCharging] = useState(false);
  const [hotMethods, setHotMethods] = useState([
    { name: 'onBindViewHolder()', calls: 0, compiled: false },
    { name: 'loadImages()', calls: 0, compiled: false },
    { name: 'measureLayout()', calls: 0, compiled: false },
    { name: 'parseJson()', calls: 0, compiled: false },
  ]);
  const [jitOutputLog, setJitOutputLog] = useState(['JIT Compiler initialised. Monitoring method execution.']);
  const [aotOutputLog, setAotOutputLog] = useState(['AOT Compiler idle. Waiting for device charging + system idle state.']);

  const executeMethod = (index) => {
    if (compilationMode !== 'jit') return;

    setHotMethods(prev => {
      const updated = [...prev];
      updated[index].calls += 1;
      
      // JIT triggers compilation after 3 calls (simulating threshold)
      if (updated[index].calls >= 3 && !updated[index].compiled) {
        updated[index].compiled = true;
        setJitOutputLog(log => [
          `[JIT COMPILE] Hot path detected: ${updated[index].name} triggered 3x. Compiling to machine code.`,
          `[CACHE] Native instruction written to JIT Code Cache for ${updated[index].name}.`,
          ...log
        ]);
      } else {
        setJitOutputLog(log => [
          `[Interpreter] Executing ${updated[index].name} (Call count: ${updated[index].calls})`,
          ...log
        ]);
      }
      return updated;
    });
  };

  // Trigger AOT compilation when device charges
  useEffect(() => {
    if (compilationMode === 'aot' && deviceCharging) {
      setAotOutputLog(log => ['[System] Device plugged in. Maintenance window triggered.', ...log]);
      
      const compileTimers = hotMethods.map((method, index) => {
        return setTimeout(() => {
          setHotMethods(prev => {
            const updated = [...prev];
            updated[index].compiled = true;
            return updated;
          });
          setAotOutputLog(log => [
            `[dex2oat] Compiled ${method.name} into native code (.odex file)`,
            ...log
          ]);
        }, (index + 1) * 1200);
      });

      return () => compileTimers.forEach(clearTimeout);
    }
  }, [compilationMode, deviceCharging]);

  const toggleCompilationMode = (mode) => {
    setCompilationMode(mode);
    setDeviceCharging(false);
    setHotMethods([
      { name: 'onBindViewHolder()', calls: 0, compiled: false },
      { name: 'loadImages()', calls: 0, compiled: false },
      { name: 'measureLayout()', calls: 0, compiled: false },
      { name: 'parseJson()', calls: 0, compiled: false },
    ]);
    if (mode === 'jit') {
      setJitOutputLog(['JIT Compiler active. Click methods below to simulate runtime execution.']);
    } else {
      setAotOutputLog(['AOT Compiler ready. Plug in charging cable below to trigger dex2oat compilation.']);
    }
  };

  return (
    <div className="bg-[#0A0A0A] text-gray-100 min-h-screen py-10 px-4 md:px-8 bg-grid-lines relative">
      {/* Decorative gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#3DDC84] opacity-[0.03] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-purple-600 opacity-[0.02] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-12 relative">
        {/* Navigation & Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
          <div className="space-y-1">
            <button
              onClick={onBack}
              className="group flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-[#3DDC84] transition-colors mb-2"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Back to Architecture Overview
            </button>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase flex items-center gap-3">
              Android <span className="text-grad-android">Runtime</span> (ART)
            </h1>
            <p className="text-gray-400 text-sm max-w-2xl font-light">
              Deep dive into the core engine responsible for compiling, managing memory, and executing the bytecodes that run Android applications.
            </p>
          </div>
          <div className="flex items-center gap-3 p-1.5 bg-white/5 border border-white/5 rounded-xl self-start">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#3DDC84]/15 border border-[#3DDC84]/30 text-[#3DDC84]">
              <Cpu size={16} />
            </div>
            <div className="text-left font-mono">
              <div className="text-[10px] text-gray-500 uppercase tracking-widest leading-none">Status</div>
              <div className="text-xs text-white font-semibold">ART Engine Active</div>
            </div>
          </div>
        </div>

        {/* 1. INTERACTIVE PIPELINE VISUALIZER */}
        <section className="glass-card rounded-2xl p-6 border-white/5 space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl font-bold uppercase tracking-wider text-white">1. Class-to-DEX Compilation Pipeline</h2>
            <p className="text-xs text-gray-400">Step through the lifecycle of Kotlin/Java source code converting down into executing hardware instructions.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Stepper Buttons (Left) */}
            <div className="lg:col-span-5 space-y-3">
              {pipelineSteps.map((step, index) => {
                const Icon = step.icon;
                const isActive = activeStep === index;
                return (
                  <button
                    key={index}
                    onClick={() => setActiveStep(index)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-4 group ${
                      isActive 
                        ? 'bg-[#3DDC84]/5 border-[#3DDC84]/30 shadow-md shadow-emerald-500/5' 
                        : 'bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/[0.08]'
                    }`}
                  >
                    <div className={`p-2.5 rounded-lg border transition-all ${
                      isActive 
                        ? 'bg-[#3DDC84] text-black border-transparent' 
                        : 'bg-white/5 text-gray-400 border-white/10 group-hover:text-white'
                    }`}>
                      <Icon size={18} />
                    </div>
                    <div className="space-y-1">
                      <div className={`text-sm font-bold font-sans tracking-wide ${isActive ? 'text-[#3DDC84]' : 'text-white'}`}>
                        {step.title}
                      </div>
                      <p className="text-xs text-gray-400 font-light leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Code/Visualization Panel (Right) */}
            <div className="lg:col-span-7 flex flex-col h-full bg-[#050505] rounded-xl border border-white/5 overflow-hidden">
              <div className="bg-[#0E0E0E] px-4 py-3 border-b border-white/5 flex items-center justify-between">
                <span className="text-xs font-mono text-gray-400 font-semibold">{pipelineSteps[activeStep].codeTitle}</span>
                <span className="px-2 py-0.5 rounded bg-[#3DDC84]/15 border border-[#3DDC84]/30 text-[9px] text-[#3DDC84] font-mono">
                  Stage {activeStep + 1}
                </span>
              </div>
              <div className="p-4 flex-grow overflow-x-auto">
                <pre className="text-left text-xs md:text-sm font-mono text-emerald-400 leading-relaxed">
                  <code>{pipelineSteps[activeStep].code}</code>
                </pre>
              </div>
              <div className="p-4 bg-[#0E0E0E] border-t border-white/5 flex items-center justify-between text-xs text-gray-500">
                <span>Architecture Target: Register-based Virtual Machine</span>
                <span>Type: Android Bytecode (.dex)</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. DVM VS ART DASHBOARD */}
        <section className="glass-card rounded-2xl p-6 border-white/5 space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl font-bold uppercase tracking-wider text-white">2. VM Evolution: Dalvik (DVM) vs ART</h2>
            <p className="text-xs text-gray-400">Comparing Dalvik (the older Android runtime) against modern Android Runtime (ART) features.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {vmFeatures.map((item, index) => (
              <div key={index} className="bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col justify-between space-y-4 hover:border-white/10 transition-colors">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider font-semibold block">
                    {item.feature}
                  </span>
                  
                  <div className="space-y-1">
                    <span className="text-[10px] font-semibold text-red-400 uppercase block">Dalvik (DVM)</span>
                    <p className="text-xs text-gray-400 leading-relaxed font-light">{item.dalvik}</p>
                  </div>
                  
                  <div className="space-y-1 pt-2 border-t border-white/5">
                    <span className="text-[10px] font-semibold text-emerald-400 uppercase block">Modern ART</span>
                    <p className="text-xs text-gray-300 leading-relaxed font-light">{item.art}</p>
                  </div>
                </div>

                <div className="bg-[#3DDC84]/10 border border-[#3DDC84]/20 rounded px-2.5 py-1.5 text-center text-[10px] font-bold text-[#3DDC84] tracking-wide uppercase">
                  {item.highlight}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. INTERACTIVE GARBAGE COLLECTION SANDBOX */}
        <section className="glass-card rounded-2xl p-6 border-white/5 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-xl font-bold uppercase tracking-wider text-white">3. Garbage Collection Sandbox (Mark & Sweep)</h2>
              <p className="text-xs text-gray-400">Allocate heap objects, disconnect references, and run the garbage collector to sweep orphaned memory blocks.</p>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <button
                onClick={allocateNode}
                disabled={gcStatus === 'marking' || gcStatus === 'sweeping' || nodes.length >= 10}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#3DDC84] text-black font-semibold text-xs rounded-lg hover:bg-emerald-400 disabled:opacity-40 transition-all font-sans"
              >
                <Plus size={14} />
                Allocate Object
              </button>
              <button
                onClick={triggerGC}
                disabled={gcStatus === 'marking' || gcStatus === 'sweeping' || nodes.length <= 1}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-600 text-white font-semibold text-xs rounded-lg hover:bg-purple-500 disabled:opacity-40 transition-all font-sans"
              >
                <RefreshCw size={14} className={gcStatus === 'marking' || gcStatus === 'sweeping' ? 'animate-spin' : ''} />
                Trigger GC
              </button>
              <button
                onClick={resetSandbox}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-white/10 text-gray-400 hover:text-white font-medium text-xs rounded-lg hover:bg-white/5 transition-all font-sans"
              >
                <Trash2 size={14} />
                Reset Heap
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Visualizer Panel (Left) */}
            <div className="lg:col-span-8 bg-black/50 border border-white/5 rounded-xl h-80 relative overflow-hidden flex items-center justify-center p-4">
              
              {/* Reference Grid lines */}
              <div className="absolute inset-0 bg-grid-lines opacity-20 pointer-events-none" />

              {/* Status HUD Overlays */}
              <div className="absolute top-3 left-3 bg-[#0A0A0A]/80 border border-white/10 px-3 py-1.5 rounded-lg text-left z-10">
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block leading-none mb-1">GC Status</span>
                <span className={`text-xs font-mono uppercase font-bold ${
                  gcStatus === 'marking' ? 'text-yellow-400 animate-pulse' :
                  gcStatus === 'sweeping' ? 'text-purple-400 animate-pulse' :
                  gcStatus === 'done' ? 'text-emerald-400' : 'text-gray-400'
                }`}>
                  {gcStatus === 'idle' && 'GC Idle'}
                  {gcStatus === 'marking' && 'Phase 1: Marking Reachable (Roots)...'}
                  {gcStatus === 'sweeping' && 'Phase 2: Sweeping Unreachable...'}
                  {gcStatus === 'done' && 'GC Run Complete'}
                </span>
              </div>

              <div className="absolute top-3 right-3 bg-[#0A0A0A]/80 border border-white/10 px-3 py-1.5 rounded-lg text-right z-10 font-mono">
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block leading-none mb-1">Reclaimed</span>
                <span className="text-xs text-purple-400 font-bold">{reclaimedBytes} KB</span>
              </div>

              {/* Memory Nodes container */}
              <div className="w-full h-full relative">
                {/* SVGs for Connector lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  {/* Root pointer paths */}
                  {nodes.map(node => {
                    if (node.isRoot) return null;
                    // Draw path from parent index (simplified visualization)
                    const parent = node.isReachable 
                      ? nodes[0] // Root
                      : nodes.find(n => !n.isReachable && n.id !== node.id && n.isRoot === false) || nodes[0];
                    
                    if (!parent) return null;
                    const isLeaked = !node.isReachable;
                    const strokeColor = gcStatus === 'marking' || gcStatus === 'sweeping'
                      ? (isLeaked ? 'rgba(239, 68, 68, 0.25)' : 'rgba(61, 220, 132, 0.4)')
                      : 'rgba(255, 255, 255, 0.1)';

                    return (
                      <line
                        key={`link-${node.id}`}
                        x1={parent.x + 40}
                        y1={parent.y + 20}
                        x2={node.x + 40}
                        y2={node.y + 20}
                        stroke={strokeColor}
                        strokeWidth="1.5"
                        strokeDasharray={isLeaked ? "3,3" : "none"}
                        className="transition-colors duration-500"
                      />
                    );
                  })}
                </svg>

                {/* Actual Visual Node Circles */}
                <AnimatePresence>
                  {nodes.map((node) => {
                    const isMarked = node.gcState === 'marking' || node.gcState === 'sweeping';
                    const isReachable = node.isReachable || node.isRoot;

                    let bgStyle = 'bg-white/5 border-white/10 text-white';
                    let glowStyle = '';
                    
                    if (node.isRoot) {
                      bgStyle = 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400';
                      glowStyle = 'shadow-[0_0_15px_rgba(61,220,132,0.15)]';
                    } else if (isMarked) {
                      if (isReachable) {
                        bgStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-400';
                        glowStyle = 'shadow-[0_0_20px_rgba(61,220,132,0.3)]';
                      } else {
                        bgStyle = 'bg-red-500/20 border-red-500 text-red-400';
                        glowStyle = 'shadow-[0_0_20px_rgba(239,68,68,0.3)]';
                      }
                    } else if (!isReachable) {
                      bgStyle = 'bg-[#151515] border-white/5 text-gray-500';
                    }

                    return (
                      <motion.div
                        key={node.id}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        style={{ left: node.x, top: node.y }}
                        className={`absolute w-24 py-2 rounded-xl border font-mono text-[10px] font-bold text-center flex flex-col justify-center items-center select-none ${bgStyle} ${glowStyle} transition-all duration-300`}
                      >
                        <span className="truncate w-full px-1">{node.label}</span>
                        {node.isRoot && (
                          <span className="text-[8px] text-emerald-500 bg-emerald-500/10 px-1 py-0.2 rounded mt-1 font-mono uppercase">
                            Root
                          </span>
                        )}
                        {!node.isRoot && isMarked && (
                          <span className={`text-[8px] px-1 py-0.2 rounded mt-1 font-mono uppercase ${
                            isReachable ? 'text-emerald-500 bg-emerald-500/15' : 'text-red-500 bg-red-500/15'
                          }`}>
                            {isReachable ? 'Reachable' : 'Orphan'}
                          </span>
                        )}
                        {!node.isRoot && !isMarked && !isReachable && (
                          <span className="text-[8px] text-gray-600 bg-white/5 px-1 py-0.2 rounded mt-1 font-mono uppercase">
                            No Ref
                          </span>
                        )}
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>

            {/* Instruction Sidebar (Right) */}
            <div className="lg:col-span-4 flex flex-col justify-between p-5 bg-white/5 border border-white/5 rounded-xl space-y-4">
              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                  <CheckCircle size={16} className="text-[#3DDC84]" />
                  Mark & Sweep Flow
                </h3>
                
                <ol className="list-decimal list-inside text-xs text-gray-400 space-y-2.5 font-light leading-relaxed">
                  <li>
                    <strong className="text-white">Allocate memory:</strong> Adds new classes/views to the live heap.
                  </li>
                  <li>
                    <strong className="text-white">The Root Object:</strong> The VM retains reference roots (threads, static variables, active JNI references).
                  </li>
                  <li>
                    <strong className="text-white">Mark Phase:</strong> The GC runs from the GC Roots, tracing all downstream nodes. Reachable objects are marked (Green). Unreachable objects remain unmarked (Red).
                  </li>
                  <li>
                    <strong className="text-white">Sweep Phase:</strong> Modern GC identifies the unmarked nodes, deallocates their memory blocks, and returns it to the free heap pool.
                  </li>
                </ol>
              </div>

              <div className="p-3 bg-[#3DDC84]/5 border border-[#3DDC84]/20 rounded-lg text-[10px] text-emerald-400 font-mono leading-normal">
                💡 <strong>ART optimization:</strong> ART runs a highly optimized concurrent GC. Rather than halting execution for the full sweep, it does the work concurrently with application threads, removing stutters.
              </div>
            </div>
          </div>
        </section>

        {/* 4. AOT VS JIT COMPILATION SIMULATOR */}
        <section className="glass-card rounded-2xl p-6 border-white/5 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4">
            <div className="space-y-1">
              <h2 className="text-xl font-bold uppercase tracking-wider text-white">4. Compilation Simulation: AOT vs JIT</h2>
              <p className="text-xs text-gray-400">Discover compile strategies: live runtime compiling (JIT) vs background idle compiling (AOT).</p>
            </div>

            <div className="flex p-0.5 bg-white/5 border border-white/5 rounded-xl">
              <button
                onClick={() => toggleCompilationMode('jit')}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg uppercase tracking-wider transition-all select-none ${
                  compilationMode === 'jit'
                    ? 'bg-[#3DDC84] text-black font-extrabold shadow'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Zap size={13} />
                JIT Compiler
              </button>
              <button
                onClick={() => toggleCompilationMode('aot')}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg uppercase tracking-wider transition-all select-none ${
                  compilationMode === 'aot'
                    ? 'bg-purple-600 text-white font-extrabold shadow'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <BatteryCharging size={13} />
                AOT Compiler
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Dynamic Interactive Controller */}
            <div className="lg:col-span-5 space-y-4">
              {compilationMode === 'jit' ? (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#3DDC84] block">Runtime JIT interprets on-the-fly</span>
                    <p className="text-xs text-gray-400 font-light leading-relaxed">
                      Tap methods repeatedly to simulate user interaction. Frequently triggered methods become "hot", signaling the JIT compiler to generate native machine code.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5">
                    {hotMethods.map((method, index) => (
                      <button
                        key={index}
                        onClick={() => executeMethod(index)}
                        className={`p-3 rounded-xl border flex items-center justify-between transition-all select-none text-left ${
                          method.compiled
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                            : 'bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/[0.08]'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <span className="text-xs font-mono font-bold block">{method.name}</span>
                          <span className="text-[10px] text-gray-500">Run count: {method.calls}</span>
                        </div>

                        {method.compiled ? (
                          <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-[9px] font-mono text-emerald-400 uppercase tracking-widest font-extrabold">
                            <CheckCircle size={10} />
                            JIT Native
                          </span>
                        ) : (
                          <span className="text-[9px] font-mono text-gray-400 bg-white/5 px-2 py-0.5 border border-white/10 rounded uppercase">
                            Interpreter
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-xs font-bold uppercase tracking-widest text-purple-400 block">Ahead-Of-Time Maintenance</span>
                    <p className="text-xs text-gray-400 font-light leading-relaxed">
                      ART executes a dex2oat daemon when the device is idle, charging, and connected to WiFi. It compiles the dex bytecode ahead of time to save device battery later.
                    </p>
                  </div>

                  {/* Charging State Simulator */}
                  <div className="p-4 bg-white/5 border border-white/5 rounded-xl flex flex-col items-center gap-4 text-center">
                    <div className={`p-4 rounded-full border transition-all ${
                      deviceCharging 
                        ? 'bg-purple-600/15 border-purple-500 text-purple-400 animate-pulse' 
                        : 'bg-white/5 border-white/10 text-gray-400'
                    }`}>
                      <BatteryCharging size={32} />
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs font-semibold text-white block">
                        {deviceCharging ? 'Device plugged in: Compiling App...' : 'Device disconnected: Idle'}
                      </span>
                      <span className="text-[10px] text-gray-500 block leading-normal">
                        Click below to charge the phone and trigger the dex2oat Ahead-Of-Time compile cycle.
                      </span>
                    </div>

                    <button
                      onClick={() => setDeviceCharging(!deviceCharging)}
                      className={`w-full py-2.5 px-4 rounded-lg font-bold text-xs uppercase tracking-wider transition-all ${
                        deviceCharging 
                          ? 'border border-purple-500/30 text-purple-400 bg-purple-500/5 hover:bg-purple-500/10' 
                          : 'bg-purple-600 hover:bg-purple-500 text-white shadow shadow-purple-500/10'
                      }`}
                    >
                      {deviceCharging ? 'Disconnect Charger' : 'Connect Charger'}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Compiler Output/Logging Panel */}
            <div className="lg:col-span-7 flex flex-col bg-[#050505] rounded-xl border border-white/5 overflow-hidden h-72">
              <div className="bg-[#0E0E0E] px-4 py-3 border-b border-white/5 flex items-center justify-between">
                <span className="text-xs font-mono text-gray-400 font-semibold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  Compiler Daemon Console Log
                </span>
                <span className="text-[10px] font-mono text-gray-500">dex2oat / jit-log</span>
              </div>
              <div className="p-4 flex-grow overflow-y-auto font-mono text-xs text-emerald-400 text-left space-y-2 select-all">
                {compilationMode === 'jit' 
                  ? jitOutputLog.map((log, index) => <div key={index} className="leading-relaxed">{log}</div>)
                  : aotOutputLog.map((log, index) => <div key={index} className="leading-relaxed">{log}</div>)
                }
              </div>
              <div className="p-3 bg-[#0E0E0E] border-t border-white/5 flex items-center justify-between text-[10px] text-gray-500 font-mono">
                <span>Memory usage: Low (profile guided)</span>
                <span>Profile Cache: Active</span>
              </div>
            </div>
          </div>
        </section>

        {/* BACK BUTTON */}
        <div className="flex justify-center pt-2">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-6 py-3 bg-[#3DDC84] text-black font-semibold rounded-xl hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/10 hover:scale-105 active:scale-95 group font-sans text-xs uppercase tracking-wider"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
            Return to Homepage
          </button>
        </div>
      </div>
    </div>
  );
}
