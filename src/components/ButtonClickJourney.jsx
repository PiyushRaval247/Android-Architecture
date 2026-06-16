import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare,
  Camera,
  Music,
  MapPin,
  Globe,
  Play,
  Pause,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  CheckCircle,
  Cpu,
  Layers,
  Settings,
  Database,
  Terminal,
  Workflow
} from 'lucide-react';

const actions = [
  {
    id: 'whatsapp',
    name: 'Send WhatsApp Message',
    icon: MessageSquare,
    color: 'emerald',
    steps: [
      {
        layer: 'Applications',
        title: 'WhatsApp App UI',
        icon: MessageSquare,
        desc: 'You type "Hello!" and tap Send. The WhatsApp app registers the touch input and creates a message payload.',
        animation: 'bubble-appear',
        log: 'com.whatsapp: onClick(send_btn) -> Payload created: {"msg": "Hello!"}'
      },
      {
        layer: 'Application Framework',
        title: 'Activity & Notification Managers',
        icon: Layers,
        desc: 'Framework managers ensure the app stays in the foreground and schedule sounds/banners for the message lifecycle.',
        animation: 'framework-glow',
        log: 'system_server: ActivityManager: Keep WhatsApp active | NotificationManager: Prepare sound'
      },
      {
        layer: 'Android Runtime (ART)',
        title: 'DEX Bytecode to Machine Code',
        icon: Workflow,
        desc: 'The Kotlin code executing the network request is compiled from DEX bytecode into native ARM machine instructions for speed.',
        animation: 'compiler-particles',
        log: 'ART: compiling DEX bytecode -> machine code (01101100 01101111 01110110 01100101)'
      },
      {
        layer: 'Hardware Abstraction Layer (HAL)',
        title: 'WiFi / Net Interface HAL',
        icon: Settings,
        desc: 'The system framework calls the network HAL to get access to the WiFi transceiver without knowing hardware driver details.',
        animation: 'hal-bridge',
        log: 'android.hardware.wifi@1.0: getWifiLinkSpeed() -> Binder bridge established'
      },
      {
        layer: 'Linux Kernel',
        title: 'Network Socket & WiFi Driver',
        icon: Terminal,
        desc: 'The Linux Kernel manages socket channels, allocates network memory, and tells the wifi driver to transmit data packets.',
        animation: 'kernel-gears',
        log: 'kernel: [wifi_driver] transmit socket buffer 0x7f4e8b0 -> tx channel 6'
      },
      {
        layer: 'Hardware',
        title: 'WiFi Antennas & Chipset',
        icon: Cpu,
        desc: 'The physical WiFi modem translates binary packets into 2.4/5GHz radio wave pulses and broadcasts them over the air.',
        animation: 'hardware-broadcast',
        log: 'hardware: WiFi chip TX power 18dBm. Message Broadcast Success. (Latency: 14ms)'
      }
    ]
  },
  {
    id: 'camera',
    name: 'Take Photo',
    icon: Camera,
    color: 'cyan',
    steps: [
      {
        layer: 'Applications',
        title: 'Camera Viewfinder UI',
        icon: Camera,
        desc: 'You tap the Shutter button. The Camera app issues a capture request to lock the camera parameters.',
        animation: 'shutter-flash',
        log: 'com.android.camera: captureRequest() triggered.'
      },
      {
        layer: 'Application Framework',
        title: 'Camera Service & Window Manager',
        icon: Layers,
        desc: 'The Java Camera Service maps request calls and the Window Manager freezes current overlay elements.',
        animation: 'framework-glow',
        log: 'system_server: Camera2Service: CaptureSession locked | WindowManager: Viewfinder refresh'
      },
      {
        layer: 'Native Libraries',
        title: 'C++ libjpeg & OpenSL ES',
        icon: Database,
        desc: 'High-performance native C++ libraries handle direct memory mapping and image compression algorithms.',
        animation: 'native-comp',
        log: 'libjpeg: compress_raw_to_jpeg() | buffer size: 4.2MB'
      },
      {
        layer: 'Hardware Abstraction Layer (HAL)',
        title: 'Camera HAL Adapter',
        icon: Settings,
        desc: 'The Camera HAL provides standardized registers mapping raw capture commands to the physical sensor drivers.',
        animation: 'hal-bridge',
        log: 'android.hardware.camera.provider@2.4: openSession(sensor_id_0)'
      },
      {
        layer: 'Linux Kernel',
        title: 'V4L2 Video Driver',
        icon: Terminal,
        desc: 'The Video4Linux2 kernel driver initializes the sensor lens, coordinates power, and accesses device registers.',
        animation: 'kernel-gears',
        log: 'kernel: [v4l2_driver] CMOS sensor active | focal length set to 24mm'
      },
      {
        layer: 'Hardware',
        title: 'CMOS Sensor & Flash ROM',
        icon: Cpu,
        desc: 'The physical CMOS camera sensor opens apertures, absorbs photons, and saves the resulting bytes into flash memory.',
        animation: 'hardware-broadcast',
        log: 'hardware: Captured 4000x3000 photo. Saved to persistent Flash storage. Success.'
      }
    ]
  },
  {
    id: 'music',
    name: 'Play Music',
    icon: Music,
    color: 'purple',
    steps: [
      {
        layer: 'Applications',
        title: 'Music Player App',
        icon: Music,
        desc: 'You press Play on your playlist. The application accesses local storage and initiates decoding.',
        animation: 'disc-rotate',
        log: 'com.android.music: playTrack("synth_wave_dream.mp3")'
      },
      {
        layer: 'Application Framework',
        title: 'Audio Manager Service',
        icon: Layers,
        desc: 'The framework Audio Manager requests audio focus to silence incoming calls or alerts during music play.',
        animation: 'framework-glow',
        log: 'system_server: AudioManager: Request focus SUCCESS | Stream type: MUSIC'
      },
      {
        layer: 'Native Libraries',
        title: 'Media Framework (C++)',
        icon: Database,
        desc: 'Native Stagefright C++ media player reads the audio track and decodes MP3 frames into raw PCM stream.',
        animation: 'native-comp',
        log: 'stagefright: decoding mp3 -> PCM audio stream | Bitrate: 320kbps'
      },
      {
        layer: 'Hardware Abstraction Layer (HAL)',
        title: 'Audio HAL Interface',
        icon: Settings,
        desc: 'The Audio HAL maps standard PCM volume variables to the audio DAC hardware registers.',
        animation: 'hal-bridge',
        log: 'android.hardware.audio@2.0: openOutputStream(speaker_primary)'
      },
      {
        layer: 'Linux Kernel',
        title: 'ALSA Sound Driver',
        icon: Terminal,
        desc: 'Advanced Linux Sound Architecture (ALSA) driver allocates DMA buffers to stream output chunks to sound hardware.',
        animation: 'kernel-gears',
        log: 'kernel: [snd_soc_driver] DMA transfer initialized. Buffer size: 2048 samples'
      },
      {
        layer: 'Hardware',
        title: 'Audio DAC & Speaker',
        icon: Cpu,
        desc: 'The Digital-to-Analog Converter (DAC) turns PCM digital bits into analog signals, vibrating the speaker coil.',
        animation: 'hardware-broadcast',
        log: 'hardware: Speaker coil vibrating. Audio active. Output frequency 20Hz - 20kHz.'
      }
    ]
  },
  {
    id: 'gps',
    name: 'Get GPS Location',
    icon: MapPin,
    color: 'blue',
    steps: [
      {
        layer: 'Applications',
        title: 'Maps App / Viewfinder',
        icon: MapPin,
        desc: 'You click "My Location". The Maps application requests your GPS coordinates to center your map view.',
        animation: 'gps-pulse',
        log: 'com.google.android.apps.maps: requestLocationUpdates()'
      },
      {
        layer: 'Application Framework',
        title: 'Location Manager Service',
        icon: Layers,
        desc: 'The Location Manager checks runtime manifest permissions and coordinates between GPS, Cell, and WiFi networks.',
        animation: 'framework-glow',
        log: 'system_server: LocationManagerService: ACCESS_FINE_LOCATION permission verified'
      },
      {
        layer: 'Android Runtime (ART)',
        title: 'DEX Runtime Libraries',
        icon: Workflow,
        desc: 'Runtime libraries coordinate native process hooks, translating Java location interfaces into C++ binder targets.',
        animation: 'compiler-particles',
        log: 'ART: invoke-virtual LocationManagerService.getLastKnownLocation()'
      },
      {
        layer: 'Hardware Abstraction Layer (HAL)',
        title: 'GPS / GNSS HAL Adapter',
        icon: Settings,
        desc: 'The GNSS HAL translates location requests into low-level NMEA coordinate streaming protocols.',
        animation: 'hal-bridge',
        log: 'android.hardware.gnss@2.0: startNavigation()'
      },
      {
        layer: 'Linux Kernel',
        title: 'Serial UART Driver',
        icon: Terminal,
        desc: 'The Linux Kernel serial driver opens a serial channel to read positioning NMEA strings from the GPS antenna.',
        animation: 'kernel-gears',
        log: 'kernel: [tty_driver] opened GPS ttyHS0 | read latitude: 37.7749'
      },
      {
        layer: 'Hardware',
        title: 'GPS Antenna Receiver',
        icon: Cpu,
        desc: 'The physical GPS antenna receives satellite signals, calculates timing delays, and outputs latitude/longitude.',
        animation: 'hardware-broadcast',
        log: 'hardware: Connected to 9 GPS satellites. Lat: 37.7749, Lon: -122.4194. Success.'
      }
    ]
  },
  {
    id: 'chrome',
    name: 'Open Web Page',
    icon: Globe,
    color: 'sky',
    steps: [
      {
        layer: 'Applications',
        title: 'Chrome Browser App',
        icon: Globe,
        desc: 'You enter "wikipedia.org" and press Go. The browser app prepares to render the web request layout.',
        animation: 'chrome-load',
        log: 'com.android.chrome: loadUrl("https://wikipedia.org")'
      },
      {
        layer: 'Application Framework',
        title: 'Window Manager & WebView',
        icon: Layers,
        desc: 'The Window Manager prepares screen rendering slots; the System WebView framework hooks browser requests.',
        animation: 'framework-glow',
        log: 'system_server: WindowManager: Prepare display buffer slot | WebView: Init process'
      },
      {
        layer: 'Native Libraries',
        title: 'WebKit & SQLite & V8',
        icon: Database,
        desc: 'The high performance WebKit parser compiles HTML, SQLite checks browser cache, and V8 runs javascript.',
        animation: 'native-comp',
        log: 'libwebkit: parseHTML() | libsqlite: check_cache() -> MISSED'
      },
      {
        layer: 'Hardware Abstraction Layer (HAL)',
        title: 'Network HAL Bridge',
        icon: Settings,
        desc: 'The network HAL handles standard internet socket bridges, translating networking API to baseband drivers.',
        animation: 'hal-bridge',
        log: 'android.hardware.net@1.0: configureSocket()'
      },
      {
        layer: 'Linux Kernel',
        title: 'TCP/IP Driver Stack',
        icon: Terminal,
        desc: 'The Linux kernel TCP/IP network layer wraps TCP frames, schedules packet queues, and drives WiFi interfaces.',
        animation: 'kernel-gears',
        log: 'kernel: [net_driver] TCP/IP Socket open on port 443 | route via wlan0'
      },
      {
        layer: 'Hardware',
        title: 'WiFi / LTE Radios',
        icon: Cpu,
        desc: 'The physical radio transmitter sends request packets into the air. Page renders on the display panel.',
        animation: 'hardware-broadcast',
        log: 'hardware: Transmitted DNS query | Received HTML payload 14.5KB. Render OK.'
      }
    ]
  }
];

export default function ButtonClickJourney() {
  const [activeActionId, setActiveActionId] = useState(actions[0].id);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const activeAction = actions.find((a) => a.id === activeActionId);
  const totalSteps = activeAction.steps.length;

  useEffect(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, [activeActionId]);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev < totalSteps - 1) {
            return prev + 1;
          } else {
            setIsPlaying(false);
            return prev;
          }
        });
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, totalSteps]);

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const ActionIcon = activeAction.icon;

  return (
    <section id="journey" className="py-10 md:py-14 px-4 md:px-8 bg-grid-lines border-t border-white/5 relative">
      {/* Decorative gradients */}
      <div className="absolute top-1/2 left-10 w-80 h-80 bg-purple-500 opacity-[0.02] rounded-full blur-[80px]" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-500 opacity-[0.02] rounded-full blur-[80px]" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-6 space-y-3">
          <h2 className="text-2xl md:text-4xl font-bold font-sans tracking-tight text-white uppercase">
            Action Flow Simulator
          </h2>
          <p className="text-gray-400 text-sm md:text-base font-light">
            Select a common action below to trace how data travels through the Android architecture stacks in real-time.
          </p>
        </div>

        {/* Action Selectors */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {actions.map((act) => {
            const Icon = act.icon;
            const isActive = activeActionId === act.id;
            return (
              <button
                key={act.id}
                onClick={() => setActiveActionId(act.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs transition-all hover:scale-105 active:scale-95 ${
                  isActive
                    ? 'bg-[#3DDC84] text-black font-semibold shadow-lg shadow-emerald-500/20'
                    : 'glass-card border-white/10 hover:border-white/20 text-gray-300 hover:text-white'
                }`}
              >
                <Icon size={18} />
                <span className="font-sans text-xs md:text-sm">{act.name}</span>
              </button>
            );
          })}
        </div>

        {/* Core Journey Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Visual Simulation (Left/Center) */}
          <div className="lg:col-span-7 flex flex-col justify-between glass-card rounded-2xl p-4 border-white/10 relative overflow-hidden min-h-[400px]">
            {/* Simulation Header / Controller */}
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">
                  Live Flow: {activeAction.name}
                </span>
              </div>

              {/* Play/Pause controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={`p-2 rounded-lg transition-colors ${
                    isPlaying ? 'bg-amber-500/20 text-amber-400' : 'bg-[#3DDC84]/20 text-[#3DDC84]'
                  }`}
                  title={isPlaying ? 'Pause auto-play' : 'Auto-play sequence'}
                >
                  {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                </button>
                <button
                  onClick={handleReset}
                  className="p-2 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10"
                  title="Reset flow"
                >
                  <RotateCcw size={16} />
                </button>
              </div>
            </div>

            {/* Visual Layers Stack */}
            <div className="flex flex-col gap-2 relative py-2 flex-grow justify-center">
              {/* Animated downward flow packet */}
              <div className="absolute left-[29px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#3DDC84] to-[#A855F7] opacity-20" />

              {activeAction.steps.map((step, idx) => {
                const isCurrent = idx === currentStep;
                const isPassed = idx < currentStep;
                const StepIcon = step.icon;

                return (
                  <div key={idx} className="flex items-center gap-4 relative">
                    {/* Layer indicator node */}
                    <div className="relative z-10">
                      <motion.div
                        animate={{
                          scale: isCurrent ? 1.15 : 1,
                          borderColor: isCurrent ? '#3DDC84' : isPassed ? '#A855F7' : 'rgba(255,255,255,0.1)',
                          backgroundColor: isCurrent ? '#3DDC84' : isPassed ? '#1a0b2e' : '#121212'
                        }}
                        transition={{ duration: 0.3 }}
                        className={`w-10 h-10 rounded-full border-2 flex items-center justify-center`}
                      >
                        <StepIcon
                          size={16}
                          className={isCurrent ? 'text-black font-extrabold' : isPassed ? 'text-[#A855F7]' : 'text-gray-500'}
                        />
                      </motion.div>
                      {/* Pulse rings on active layer */}
                      {isCurrent && (
                        <div className="absolute inset-0 rounded-full border border-emerald-500 animate-ping opacity-60 pointer-events-none" />
                      )}
                    </div>

                    {/* Horizontal bar representation */}
                    <div className="flex-grow">
                      <motion.div
                        animate={{
                          borderColor: isCurrent ? '#3DDC84' : 'rgba(255,255,255,0.05)',
                          backgroundColor: isCurrent ? 'rgba(61,220,132,0.08)' : 'rgba(18,18,18,0.4)'
                        }}
                        transition={{ duration: 0.3 }}
                        className={`py-2 px-3.5 rounded-xl border text-left flex justify-between items-center`}
                      >
                        <div>
                          <span className={`text-[10px] uppercase font-mono tracking-wider font-semibold ${isCurrent ? 'text-[#3DDC84]' : 'text-gray-500'}`}>
                            {step.layer}
                          </span>
                          <h4 className={`text-sm font-semibold font-sans mt-0.5 ${isCurrent ? 'text-white' : 'text-gray-400'}`}>
                            {step.title}
                          </h4>
                        </div>

                        {/* Status Checkmark */}
                        {isPassed && (
                          <CheckCircle size={16} className="text-[#A855F7]" />
                        )}
                        {isCurrent && (
                          <span className="text-[10px] font-mono font-semibold px-2 py-0.5 bg-[#3DDC84]/20 text-[#3DDC84] rounded animate-pulse">
                            PROCESSING
                          </span>
                        )}
                      </motion.div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Stepper Controllers */}
            <div className="flex justify-between items-center pt-4 border-t border-white/5 mt-4">
              <button
                onClick={handlePrev}
                disabled={currentStep === 0}
                className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg border border-white/10 hover:bg-white/5 active:scale-95 disabled:opacity-40 disabled:pointer-events-none"
              >
                <ArrowLeft size={14} />
                Prev Layer
              </button>
              <span className="text-xs font-mono text-gray-400">
                Layer {currentStep + 1} of {totalSteps}
              </span>
              <button
                onClick={handleNext}
                disabled={currentStep === totalSteps - 1}
                className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 active:scale-95 disabled:opacity-40 disabled:pointer-events-none text-white"
              >
                Next Layer
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Explanation Logs panel (Right) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeActionId}-${currentStep}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="glass-card rounded-2xl p-4 md:p-5 text-left border-purple-500/20 shadow-xl h-full flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Step details header */}
                  <div>
                    <span className="text-[10px] uppercase font-mono font-semibold text-[#A855F7] tracking-widest">
                      Step {currentStep + 1} Spec Detail
                    </span>
                    <h3 className="text-xl font-bold font-sans text-white mt-1">
                      {activeAction.steps[currentStep].title}
                    </h3>
                  </div>

                  {/* Main Description */}
                  <p className="text-gray-300 font-light leading-relaxed text-xs md:text-sm">
                    {activeAction.steps[currentStep].desc}
                  </p>

                  {/* Tech animation showcase block */}
                  <div className="p-3 rounded-xl bg-black/40 border border-white/5 flex items-center justify-center relative overflow-hidden min-h-[90px]">
                    <div className="absolute top-2 right-2 flex gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                      <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                      <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                    </div>

                    {/* Step-specific visual representations */}
                    {activeAction.steps[currentStep].animation === 'bubble-appear' && (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl max-w-[80%] shadow-lg shadow-emerald-500/5 font-sans"
                      >
                        <p className="text-xs font-semibold uppercase font-mono mb-1 text-emerald-500">WhatsApp Engine</p>
                        <p className="text-sm font-medium">"Hello!" packet queued for socket transmission.</p>
                      </motion.div>
                    )}

                    {activeAction.steps[currentStep].animation === 'shutter-flash' && (
                      <motion.div
                        animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="w-16 h-16 rounded-full border-4 border-dashed border-cyan-400 flex items-center justify-center"
                      >
                        <Camera size={24} className="text-cyan-400" />
                      </motion.div>
                    )}

                    {activeAction.steps[currentStep].animation === 'disc-rotate' && (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, ease: 'linear', duration: 4 }}
                        className="w-16 h-16 rounded-full border-4 border-double border-purple-500 flex items-center justify-center bg-purple-500/20"
                      >
                        <Music size={24} className="text-purple-400" />
                      </motion.div>
                    )}

                    {activeAction.steps[currentStep].animation === 'gps-pulse' && (
                      <div className="relative flex items-center justify-center">
                        <span className="animate-ping absolute inline-flex h-12 w-12 rounded-full bg-blue-400 opacity-75"></span>
                        <div className="relative rounded-full p-4 bg-blue-500 text-white">
                          <MapPin size={24} />
                        </div>
                      </div>
                    )}

                    {activeAction.steps[currentStep].animation === 'chrome-load' && (
                      <div className="flex flex-col items-center gap-2">
                        <div className="flex gap-2">
                          <div className="w-2 h-2 rounded-full bg-[#3DDC84] animate-bounce" style={{ animationDelay: '0ms' }} />
                          <div className="w-2 h-2 rounded-full bg-[#3DDC84] animate-bounce" style={{ animationDelay: '150ms' }} />
                          <div className="w-2 h-2 rounded-full bg-[#3DDC84] animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                        <span className="text-xs text-gray-400 font-mono">wikipedia.org routing...</span>
                      </div>
                    )}

                    {activeAction.steps[currentStep].animation === 'framework-glow' && (
                      <div className="flex flex-col gap-2 w-full px-4">
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ left: '-100%' }}
                            animate={{ left: '100%' }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                            className="h-full w-1/3 bg-cyan-400 relative"
                          />
                        </div>
                        <span className="text-xs text-cyan-400 text-center font-mono font-semibold">system_server IPC Dispatch</span>
                      </div>
                    )}

                    {activeAction.steps[currentStep].animation === 'compiler-particles' && (
                      <div className="grid grid-cols-4 gap-2 text-center text-xs font-mono text-emerald-400">
                        {['DEX', '0101', 'ARM64', 'JIT'].map((txt, index) => (
                          <motion.div
                            key={index}
                            animate={{ y: [-3, 3, -3], opacity: [0.7, 1, 0.7] }}
                            transition={{ repeat: Infinity, duration: 1.5, delay: index * 0.15 }}
                            className="p-1 border border-emerald-500/20 bg-emerald-500/5 rounded font-bold"
                          >
                            {txt}
                          </motion.div>
                        ))}
                      </div>
                    )}

                    {activeAction.steps[currentStep].animation === 'native-comp' && (
                      <div className="flex items-center gap-3">
                        <div className="p-3 bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 rounded-lg animate-pulse">
                          <Database size={20} />
                        </div>
                        <span className="text-xs font-mono text-gray-400 leading-snug">Native buffer stream decoding.<br />Process priority: REALTIME</span>
                      </div>
                    )}

                    {activeAction.steps[currentStep].animation === 'hal-bridge' && (
                      <div className="flex flex-col items-center gap-2">
                        <div className="flex gap-4 items-center">
                          <span className="text-[10px] font-mono text-gray-400">Java SDK</span>
                          <div className="w-12 h-0.5 bg-gradient-to-r from-emerald-500 to-purple-500 animate-pulse" />
                          <span className="text-[10px] font-mono text-gray-400">HAL C++</span>
                        </div>
                        <span className="text-[10px] font-mono text-purple-400 font-bold bg-purple-500/10 px-2 py-0.5 rounded">
                          HIDL / AIDL Binder Interface
                        </span>
                      </div>
                    )}

                    {activeAction.steps[currentStep].animation === 'kernel-gears' && (
                      <div className="flex gap-4 items-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, ease: 'linear', duration: 3 }}
                          className="w-10 h-10 border-4 border-dashed border-pink-400 rounded-full flex items-center justify-center text-pink-400"
                        >
                          ⚙️
                        </motion.div>
                        <span className="text-xs font-mono text-pink-400">Sysfs IRQ Handler active</span>
                      </div>
                    )}

                    {activeAction.steps[currentStep].animation === 'hardware-broadcast' && (
                      <div className="flex flex-col items-center gap-1.5">
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-[#3DDC84]/20 border border-[#3DDC84]/30 rounded-lg text-[#3DDC84] font-bold font-sans animate-bounce">
                          <CheckCircle size={14} />
                          ACTION COMPLETED
                        </div>
                        <span className="text-[10px] font-mono text-gray-500">Hardware state: SUCCESS (0x0)</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Live Console Output Log */}
                <div className="mt-4">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-semibold mb-1.5 block">
                    Android System Log (Logcat)
                  </span>
                  <div className="p-2.5 rounded-lg bg-black font-mono text-xs text-gray-400 border border-white/5 break-all select-all">
                    <span className="text-[#3DDC84] font-bold">D/AndroidSystem: </span>
                    {activeAction.steps[currentStep].log}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
