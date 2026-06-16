import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Smartphone,
  Camera,
  MessageSquare,
  MapPin,
  Music,
  Globe,
  Wifi,
  Battery,
  Home,
  ChevronLeft,
  Square,
  Send,
  Play,
  Pause,
  Compass,
  Cpu
} from 'lucide-react';

const searchableItems = [
  {
    name: 'Activity Manager',
    desc: 'Manages app lifecycle, screen tasks, and back stack routing.',
    code: 'val am = context.getSystemService(Context.ACTIVITY_SERVICE) as ActivityManager',
    layer: 'Application Framework'
  },
  {
    name: 'SQLite Database',
    desc: 'Handles localized, relational persistent tables inside the app sandbox.',
    code: 'val db = SQLiteDatabase.openOrCreateDatabase("users.db", null)',
    layer: 'Libraries'
  },
  {
    name: 'SurfaceFlinger',
    desc: 'Native C++ graphics compositor blending multi-app view layers in physical sync.',
    code: 'sp<SurfaceComposerClient> client = new SurfaceComposerClient();',
    layer: 'Libraries'
  },
  {
    name: 'Audio HAL',
    desc: 'Standard PCM register mapper bridging higher APIs to sound drivers.',
    code: 'audio_hw_device_t* dev; // Loaded from hw_get_module()',
    layer: 'HAL'
  },
  {
    name: 'Binder IPC',
    desc: 'Kernel transaction driver managing high-speed client-server IPC memory maps.',
    code: 'ioctl(binder_fd, BINDER_WRITE_READ, &bwr); // binder.c',
    layer: 'Linux Kernel'
  },
  {
    name: 'Display Driver',
    desc: 'Kernel video device feeding sync clocks and pixel framebuffers.',
    code: 'ioctl(fb_fd, FBIOPUT_VSCREENINFO, &var_info);',
    layer: 'Linux Kernel'
  }
];

export default function DeviceSimulator() {
  const [activeApp, setActiveApp] = useState(null); // 'camera', 'chat', 'map', 'music', 'browser'
  const [consoleLogs, setConsoleLogs] = useState([
    'System Boot Successful...',
    'ART execution environment initialized.',
    'HAL daemon active on port 8080.',
    'Tap an app on the phone screen to start.'
  ]);
  const [simulatedState, setSimulatedState] = useState('');
  const [chatMessage, setChatMessage] = useState('');
  const [chats, setChats] = useState([
    { text: 'Hey, let\'s learn Android!', sender: 'other' }
  ]);
  const [photoCaptured, setPhotoCaptured] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  // Added new interactive states for real-time inspection
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSearchItem, setSelectedSearchItem] = useState(null);
  const [activeTab, setActiveTab] = useState('logcat');

  const getAppStackLayers = (app) => {
    const stacks = {
      camera: [
        { type: 'Application Layer', name: 'com.android.camera (Kotlin UI)', desc: 'Invokes camera capture activity via Jetpack Compose buttons.' },
        { type: 'Application Framework', name: 'CameraManager Service', desc: 'Directs frameworks to verify client permissions and allocate system service binding hooks.' },
        { type: 'Libraries / C++ Native', name: 'libcamera_client.so', desc: 'Translates binder transactions to native camera service memory maps.' },
        { type: 'Hardware Abstraction (HAL)', name: 'Camera HAL Adapter', desc: 'Standardizes register operations mapping raw capture commands to drivers.' },
        { type: 'Linux Kernel Driver', name: 'v4l2_camera module (Linux)', desc: 'Directs the hardware CMOS chip interface to start streaming camera buffers.' }
      ],
      chat: [
        { type: 'Application Layer', name: 'WhatsApp Activity (Kotlin UI)', desc: 'Listens to text entries and fires send operations.' },
        { type: 'Application Framework', name: 'ConnectivityManager', desc: 'Confirms route paths and initiates network sockets.' },
        { type: 'Libraries / C++ Native', name: 'libssl.so & libc.so', desc: 'Encodes message payload packets with TLS cryptographic keys.' },
        { type: 'Hardware Abstraction (HAL)', name: 'Network HAL Bridge', desc: 'Bridges framework requests down to socket controllers.' },
        { type: 'Linux Kernel Driver', name: 'net_filter & WiFi Driver', desc: 'Streams baseband RF packets over physical transceiver hardware.' }
      ],
      map: [
        { type: 'Application Layer', name: 'Google Maps App (Kotlin UI)', desc: 'Renders map grids and tracks viewport shifts.' },
        { type: 'Application Framework', name: 'LocationManagerService', desc: 'Manages requests for GPS coordinates from the framework.' },
        { type: 'Libraries / C++ Native', name: 'libsqlite.so', desc: 'Queries localized databases to load layout resources and credentials.' },
        { type: 'Hardware Abstraction (HAL)', name: 'GNSS HAL Adapter', desc: 'Parses satellite signal structures into NMEA streams.' },
        { type: 'Linux Kernel Driver', name: 'gps_driver module', desc: 'Directs baseband GPS chips to query coordinate feeds.' }
      ],
      music: [
        { type: 'Application Layer', name: 'com.android.music (Kotlin UI)', desc: 'Listens to media control taps.' },
        { type: 'Application Framework', name: 'AudioManager & MediaPlayer', desc: 'Manages system audio focus and media playback codecs.' },
        { type: 'Libraries / C++ Native', name: 'libstagefright.so', desc: 'Native C++ multimedia engine decoding compressed MP3 buffers.' },
        { type: 'Hardware Abstraction (HAL)', name: 'Audio HAL Module', desc: 'Translates digital PCM samples to driver registers.' },
        { type: 'Linux Kernel Driver', name: 'alsa_driver (Linux)', desc: 'Directs physical speaker DACs via standard DMA buffers.' }
      ],
      browser: [
        { type: 'Application Layer', name: 'Browser View (Kotlin UI)', desc: 'Coordinates address queries and layouts.' },
        { type: 'Application Framework', name: 'WebViewClient Service', desc: 'Exposes rendering interfaces to application threads.' },
        { type: 'Libraries / C++ Native', name: 'libwebkit.so', desc: 'Native parser compiling HTML, CSS, and javascript tokens.' },
        { type: 'Hardware Abstraction (HAL)', name: 'Graphics HAL (SurfaceFlinger)', desc: 'Triggers SurfaceComposer frames to sync graphic layers.' },
        { type: 'Linux Kernel Driver', name: 'mali_gpu_driver (Linux)', desc: 'Speeds up viewport composition via hardware registers.' }
      ]
    };
    return stacks[app] || [];
  };

  const addLog = (log) => {
    setConsoleLogs((prev) => [...prev.slice(-6), `[${new Date().toLocaleTimeString()}] ${log}`]);
  };

  const selectApp = (appName) => {
    setActiveApp(appName);
    addLog(`Launching application: com.android.${appName}`);
    setPhotoCaptured(false);
    setIsPlayingMusic(false);
  };

  const handleHomeClick = () => {
    setActiveApp(null);
    setPhotoCaptured(false);
    setIsPlayingMusic(false);
    addLog('Returning to Launcher main screen');
  };

  // App specific actions
  const takePhoto = () => {
    setPhotoCaptured(true);
    addLog('API request: CameraService.takePicture()');
    addLog('HAL call: CameraHAL.captureImage() -> OK');
    addLog('Kernel IRQ: v4l2_device triggered');
    addLog('Saved photo: /storage/emulated/0/DCIM/IMG_001.jpg');
    setTimeout(() => setPhotoCaptured(false), 2000);
  };

  const sendChatMessage = () => {
    if (!chatMessage.trim()) return;
    setChats((prev) => [...prev, { text: chatMessage, sender: 'me' }]);
    const currentMsg = chatMessage;
    setChatMessage('');
    addLog(`Socket output: "${currentMsg.substring(0, 15)}..."`);
    addLog('Kernel: Net Filter payload routed through socket 3');
    addLog('Hardware: baseband transmit successful');
  };

  const triggerGpsLocate = () => {
    addLog('API call: LocationManager.requestSingleUpdate()');
    addLog('HAL request: GNSS HAL query satellites...');
    addLog('GPS status: Satellites tracked [9]');
    addLog('Coordinates: Lat 37.7749, Lon -122.4194');
  };

  const toggleMusic = () => {
    setIsPlayingMusic(!isPlayingMusic);
    addLog(isPlayingMusic ? 'Audio stream paused.' : 'Audio focus granted. Decoding MP3 stream via Stagefright.');
    addLog(isPlayingMusic ? 'ALSA sound driver closed.' : 'ALSA sound driver streaming PCM packets to speakers.');
  };

  return (
    <section id="simulator" className="py-10 md:py-14 px-4 md:px-8 border-t border-white/5 bg-[#0A0A0A] relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-2">
          <h2 className="text-2xl md:text-4xl font-bold font-sans tracking-tight text-white uppercase">
            Device Simulator
          </h2>
          <p className="text-gray-400 text-sm md:text-base font-light">
            Interact with the virtual Android device. Select an app, perform actions, and watch how system services, HAL, and Kernel drivers react in real time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Virtual Phone (Left Column) */}
          <div className="lg:col-span-6 flex justify-center">
            {/* Phone Chassis */}
            <div className="w-[320px] h-[640px] rounded-[48px] border-[8px] border-zinc-800 bg-[#0F0F11] shadow-[0_0_40px_rgba(61,220,132,0.15)] flex flex-col overflow-hidden relative">
              {/* Speaker & Front Camera Notch */}
              <div className="absolute top-0 inset-x-0 h-6 flex justify-center items-center z-30">
                <div className="w-24 h-4 bg-black rounded-b-xl flex items-center justify-around px-4">
                  <div className="w-12 h-1 bg-zinc-800 rounded-full" />
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-900 border border-zinc-800" />
                </div>
              </div>

              {/* Screen Top Status Bar */}
              <div className="h-7 bg-black text-gray-400 flex items-center justify-between px-6 pt-1 text-[10px] font-medium font-sans select-none z-20">
                <span>10:30 AM</span>
                <div className="flex items-center gap-1.5">
                  <Wifi size={10} />
                  <span>5G</span>
                  <div className="flex items-center gap-0.5">
                    <Battery size={10} />
                    <span>85%</span>
                  </div>
                </div>
              </div>

              {/* Main Screen Viewport */}
              <div className="flex-grow bg-[#0F0F11] relative text-left overflow-hidden select-none">
                <AnimatePresence mode="wait">
                  {activeApp === null ? (
                    /* Home Screen Launcher */
                    <motion.div
                      key="launcher"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 p-6 flex flex-col justify-between bg-gradient-to-b from-[#121212] to-[#0D0D0E]"
                    >
                      {/* Welcome message */}
                      <div className="pt-8">
                        <h4 className="text-white text-base font-bold font-sans">Pixel Launcher</h4>
                        <p className="text-gray-500 text-xs mt-0.5">Select a core app below</p>
                      </div>

                      {/* App Grid */}
                      <div className="grid grid-cols-3 gap-6 my-auto justify-items-center">
                        <button
                          onClick={() => selectApp('camera')}
                          className="flex flex-col items-center gap-2 hover:scale-105 active:scale-95 transition-transform"
                        >
                          <div className="w-14 h-14 rounded-2xl bg-cyan-500 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
                            <Camera size={26} />
                          </div>
                          <span className="text-[10px] text-gray-300 font-semibold">Camera</span>
                        </button>

                        <button
                          onClick={() => selectApp('chat')}
                          className="flex flex-col items-center gap-2 hover:scale-105 active:scale-95 transition-transform"
                        >
                          <div className="w-14 h-14 rounded-2xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                            <MessageSquare size={26} />
                          </div>
                          <span className="text-[10px] text-gray-300 font-semibold">Chat</span>
                        </button>

                        <button
                          onClick={() => selectApp('map')}
                          className="flex flex-col items-center gap-2 hover:scale-105 active:scale-95 transition-transform"
                        >
                          <div className="w-14 h-14 rounded-2xl bg-blue-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                            <MapPin size={26} />
                          </div>
                          <span className="text-[10px] text-gray-300 font-semibold">GPS Map</span>
                        </button>

                        <button
                          onClick={() => selectApp('music')}
                          className="flex flex-col items-center gap-2 hover:scale-105 active:scale-95 transition-transform"
                        >
                          <div className="w-14 h-14 rounded-2xl bg-purple-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/20">
                            <Music size={26} />
                          </div>
                          <span className="text-[10px] text-gray-300 font-semibold">Music</span>
                        </button>

                        <button
                          onClick={() => selectApp('browser')}
                          className="flex flex-col items-center gap-2 hover:scale-105 active:scale-95 transition-transform"
                        >
                          <div className="w-14 h-14 rounded-2xl bg-amber-500 flex items-center justify-center text-white shadow-lg shadow-amber-500/20">
                            <Globe size={26} />
                          </div>
                          <span className="text-[10px] text-gray-300 font-semibold">Browser</span>
                        </button>
                      </div>

                      {/* Google Search Bar widget */}
                      <div className="w-full relative mt-auto">
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search component frameworks..."
                          className="w-full py-2.5 px-4 pl-9 rounded-full bg-white/5 border border-white/10 text-xs text-white placeholder-gray-500 font-sans focus:outline-none focus:border-[#3DDC84] focus:ring-1 focus:ring-[#3DDC84]/20"
                        />
                        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-xs select-none">🔍</div>
                        {searchQuery && (
                          <div className="absolute left-0 right-0 bottom-full mb-2 bg-[#121212]/95 border border-white/10 rounded-xl max-h-48 overflow-y-auto z-40 shadow-2xl backdrop-blur-md">
                            {searchableItems
                              .filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
                              .map(item => (
                                <button
                                  key={item.name}
                                  onClick={() => {
                                    setSelectedSearchItem(item);
                                    setSearchQuery('');
                                    addLog(`Inspected component: ${item.name}`);
                                  }}
                                  className="w-full text-left px-4 py-2 hover:bg-white/5 text-xs text-gray-300 font-sans transition-colors border-b border-white/5 last:border-0"
                                >
                                  <span className="font-bold text-white block">{item.name}</span>
                                  <span className="text-[9px] text-[#3DDC84] uppercase font-mono tracking-wider">{item.layer}</span>
                                </button>
                              ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ) : activeApp === 'camera' ? (
                    /* Mock Camera App */
                    <motion.div
                      key="camera-app"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black flex flex-col justify-between"
                    >
                      {/* Viewfinder */}
                      <div className="flex-grow flex items-center justify-center relative overflow-hidden bg-zinc-950 border-b border-white/5">
                        <div className="absolute inset-0 opacity-20 pointer-events-none flex flex-col justify-between p-4">
                          <div className="flex justify-between">
                            <div className="w-4 h-4 border-t-2 border-l-2 border-white" />
                            <div className="w-4 h-4 border-t-2 border-r-2 border-white" />
                          </div>
                          <div className="flex justify-between">
                            <div className="w-4 h-4 border-b-2 border-l-2 border-white" />
                            <div className="w-4 h-4 border-b-2 border-r-2 border-white" />
                          </div>
                        </div>

                        {photoCaptured ? (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 flex flex-col items-center justify-center bg-white"
                          >
                            <span className="text-black text-xs font-extrabold tracking-widest uppercase">CAPTURED</span>
                          </motion.div>
                        ) : (
                          <div className="flex flex-col items-center gap-2 text-zinc-600">
                            <Camera size={44} className="animate-pulse" />
                            <span className="text-[9px] uppercase font-mono tracking-widest">f/1.8 Viewfinder</span>
                          </div>
                        )}
                      </div>

                      {/* Camera Controls */}
                      <div className="h-24 bg-black flex items-center justify-around px-8">
                        <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center overflow-hidden">
                          <div className="w-6 h-6 bg-zinc-900 rounded-full" />
                        </div>

                        <button
                          onClick={takePhoto}
                          className="w-16 h-16 rounded-full border-4 border-white flex items-center justify-center active:scale-90 transition-transform"
                        >
                          <div className="w-12 h-12 bg-white rounded-full" />
                        </button>

                        <div className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center">
                          <Smartphone size={14} className="text-white" />
                        </div>
                      </div>
                    </motion.div>
                  ) : activeApp === 'chat' ? (
                    /* Mock Chat App */
                    <motion.div
                      key="chat-app"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-[#0A0E12] flex flex-col justify-between"
                    >
                      {/* Header */}
                      <div className="h-10 bg-zinc-900 flex items-center px-4 border-b border-white/5">
                        <span className="text-white text-xs font-bold font-sans">WhatsApp Chat</span>
                      </div>

                      {/* Message List */}
                      <div className="flex-grow p-4 flex flex-col gap-2 overflow-y-auto">
                        {chats.map((chat, idx) => (
                          <div
                            key={idx}
                            className={`p-2 rounded-xl text-xs max-w-[80%] leading-relaxed ${
                              chat.sender === 'me'
                                ? 'bg-emerald-600 text-white self-end rounded-br-none'
                                : 'bg-zinc-800 text-gray-200 self-start rounded-bl-none'
                            }`}
                          >
                            {chat.text}
                          </div>
                        ))}
                      </div>

                      {/* Input Panel */}
                      <div className="p-2.5 bg-zinc-900 border-t border-white/5 flex gap-2 items-center">
                        <input
                          type="text"
                          value={chatMessage}
                          onChange={(e) => setChatMessage(e.target.value)}
                          placeholder="Type message..."
                          onKeyDown={(e) => e.key === 'Enter' && sendChatMessage()}
                          className="flex-grow px-3 py-1.5 rounded-lg bg-black text-white text-xs border border-white/10 focus:outline-none focus:border-emerald-500"
                        />
                        <button
                          onClick={sendChatMessage}
                          className="p-1.5 bg-emerald-500 rounded-lg text-white hover:bg-emerald-400 active:scale-90 transition-transform"
                        >
                          <Send size={12} />
                        </button>
                      </div>
                    </motion.div>
                  ) : activeApp === 'map' ? (
                    /* Mock GPS app */
                    <motion.div
                      key="map-app"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-[#0E171E] flex flex-col justify-between"
                    >
                      <div className="p-3 bg-zinc-900 flex justify-between items-center border-b border-white/5">
                        <span className="text-white text-xs font-semibold">Google Maps</span>
                        <button
                          onClick={triggerGpsLocate}
                          className="px-2 py-1 bg-blue-600 text-white rounded text-[10px] font-bold"
                        >
                          Locate
                        </button>
                      </div>

                      <div className="flex-grow flex items-center justify-center relative overflow-hidden bg-[#0A0F14]">
                        {/* Radar grid mockup */}
                        <div className="absolute inset-0 opacity-10 flex flex-col justify-around">
                          <div className="h-px bg-white w-full" />
                          <div className="h-px bg-white w-full" />
                          <div className="h-px bg-white w-full" />
                        </div>
                        <Compass className="text-blue-500/20 w-32 h-32 animate-spin" style={{ animationDuration: '10s' }} />
                        <div className="absolute flex flex-col items-center">
                          <MapPin size={24} className="text-blue-500 animate-bounce" />
                          <span className="text-[9px] font-mono text-blue-400 font-bold bg-blue-500/10 px-2 py-0.5 rounded mt-1">
                            GPS tracking...
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ) : activeApp === 'music' ? (
                    /* Mock Music app */
                    <motion.div
                      key="music-app"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-[#0F0A15] flex flex-col justify-between p-6 items-center"
                    >
                      <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Now Playing</span>

                      <div className="w-32 h-32 bg-gradient-to-tr from-purple-600 to-indigo-700 rounded-2xl shadow-xl flex items-center justify-center my-6 relative overflow-hidden">
                        <Music size={40} className="text-white/60" />
                        {isPlayingMusic && (
                          <div className="absolute bottom-2 flex gap-1.5 justify-center items-end h-8">
                            {[...Array(4)].map((_, i) => (
                              <motion.div
                                key={i}
                                animate={{ height: [4, 20, 4] }}
                                transition={{ repeat: Infinity, duration: 0.8 + i * 0.2, ease: 'easeInOut' }}
                                className="w-1.5 bg-[#3DDC84] rounded-full"
                              />
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="text-center">
                        <h4 className="text-white text-sm font-bold">Synth Wave Dream</h4>
                        <p className="text-purple-400 text-[10px] mt-0.5">Android Audio Framework</p>
                      </div>

                      <button
                        onClick={toggleMusic}
                        className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
                      >
                        {isPlayingMusic ? <Pause size={20} fill="black" className="text-black" /> : <Play size={20} fill="black" className="text-black translate-x-0.5" />}
                      </button>
                    </motion.div>
                  ) : (
                    /* Mock Browser App */
                    <motion.div
                      key="browser-app"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-[#121212] flex flex-col justify-between"
                    >
                      {/* URL input mockup */}
                      <div className="p-2 bg-zinc-900 border-b border-white/5 flex gap-2 items-center">
                        <div className="flex-grow px-3 py-1 rounded bg-black border border-white/10 text-[9px] text-gray-400 font-mono flex items-center justify-between">
                          <span>https://android.com/about</span>
                          <span className="text-[#3DDC84]">✓ Sec</span>
                        </div>
                      </div>

                      {/* Browser rendering viewport mockup */}
                      <div className="flex-grow p-4 bg-zinc-950 font-sans text-xs flex flex-col justify-start gap-4">
                        <div className="h-3 w-1/3 bg-amber-500/20 border border-amber-500/30 rounded" />
                        <div className="h-6 w-full bg-white/5 rounded" />
                        <div className="space-y-1">
                          <div className="h-2 w-full bg-white/5 rounded" />
                          <div className="h-2 w-full bg-white/5 rounded" />
                          <div className="h-2 w-2/3 bg-white/5 rounded" />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Simulated Android System Dialog / Sheet Overlay */}
                <AnimatePresence>
                  {selectedSearchItem && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-40"
                    >
                      <div className="bg-[#18181A] border border-white/10 rounded-2xl p-5 w-full flex flex-col gap-4 text-left shadow-2xl">
                        <div>
                          <span className="text-[9px] text-[#3DDC84] font-mono tracking-wider uppercase font-semibold">{selectedSearchItem.layer}</span>
                          <h4 className="text-xs font-bold text-white font-sans mt-0.5">{selectedSearchItem.name}</h4>
                        </div>
                        <p className="text-[10px] text-gray-400 font-sans leading-relaxed">
                          {selectedSearchItem.desc}
                        </p>
                        <div className="bg-black p-2.5 rounded-lg border border-white/5">
                          <span className="text-[8px] text-gray-500 font-mono block mb-1">KOTLIN / JNI API:</span>
                          <code className="text-[9px] text-purple-300 font-mono break-all font-semibold">{selectedSearchItem.code}</code>
                        </div>
                        <button
                          onClick={() => setSelectedSearchItem(null)}
                          className="mt-1 w-full py-2 bg-[#3DDC84] hover:bg-[#3DDC84]/80 text-black text-xs font-bold rounded-xl transition-all"
                        >
                          Close Inspector
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Phone Bottom Navigation Bar */}
              <div className="h-11 bg-black flex items-center justify-around px-8 border-t border-zinc-900 select-none z-20">
                <button
                  onClick={() => {
                    if (selectedSearchItem) {
                      setSelectedSearchItem(null);
                    } else {
                      handleHomeClick();
                    }
                  }}
                  className="text-gray-600 hover:text-white transition-colors"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() => {
                    setSelectedSearchItem(null);
                    handleHomeClick();
                  }}
                  className="text-gray-600 hover:text-[#3DDC84] transition-colors"
                >
                  <Home size={15} />
                </button>
                <button
                  onClick={() => {
                    setSelectedSearchItem(null);
                    handleHomeClick();
                  }}
                  className="text-gray-600 hover:text-white transition-colors"
                >
                  <Square size={10} />
                </button>
              </div>
            </div>
          </div>

          {/* System Register Console (Right Column) */}
          <div className="lg:col-span-6 text-left flex flex-col justify-between h-full min-h-[400px]">
            <div className="glass-card rounded-2xl p-4 md:p-5 border-emerald-500/20 shadow-xl flex-grow flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 text-[#3DDC84] rounded-lg glow-green">
                    <Cpu size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-sans text-white">System Registers</h3>
                    <p className="text-xs text-gray-400 font-mono mt-0.5">HAL Daemons & Binder Logs</p>
                  </div>
                </div>

                <p className="text-gray-300 text-xs md:text-sm font-light leading-relaxed mb-4">
                  Every user tap executes specific procedures inside the runtime layers. When you launch a browser, map, or camera on the left, check the system terminal logs to see details about native IPC binders, driver allocations, and file access steps.
                </p>
              </div>

              {/* Tabs selector */}
              <div className="flex gap-2 border-b border-white/10 mb-3 pb-1.5">
                <button
                  onClick={() => setActiveTab('logcat')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold font-sans transition-all ${
                    activeTab === 'logcat'
                      ? 'bg-emerald-500/15 text-[#3DDC84] border border-emerald-500/20'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Logcat Console
                </button>
                <button
                  onClick={() => setActiveTab('stack')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold font-sans transition-all ${
                    activeTab === 'stack'
                      ? 'bg-emerald-500/15 text-[#3DDC84] border border-emerald-500/20'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  JNI Stack Trace
                </button>
              </div>

              {/* Tab Content */}
              {activeTab === 'logcat' ? (
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-semibold block">
                    Android OS Console (Logcat)
                  </span>
                  <div className="p-3 rounded-xl bg-black border border-white/5 font-mono text-xs text-gray-400 space-y-1.5 select-text min-h-[180px] flex flex-col justify-end">
                    {consoleLogs.map((log, idx) => (
                      <div key={idx} className="break-all">
                        <span className="text-blue-400">&gt; </span>
                        {log}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="min-h-[180px] p-3 rounded-xl bg-black border border-white/5 flex flex-col justify-center">
                  {activeApp === null ? (
                    <div className="text-center text-gray-500 text-xs py-6 font-sans">
                      <p>💤 System Idle</p>
                      <p className="text-[10px] mt-1 text-gray-600">Tap an app on the smartphone mockup to inspect its JNI call stack layers.</p>
                    </div>
                  ) : (
                    <div className="space-y-3 py-1.5">
                      <span className="text-[10px] uppercase font-mono tracking-widest text-[#3DDC84] font-bold block mb-1">
                        Active App Stack: com.android.{activeApp}
                      </span>
                      <div className="relative pl-6 border-l-2 border-emerald-500/20 space-y-3">
                        {getAppStackLayers(activeApp).map((layer, idx) => (
                          <motion.div
                            key={layer.name}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="relative flex flex-col text-left"
                          >
                            {/* Glowing node point */}
                            <span className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-[#3DDC84] border-2 border-black glow-green animate-pulse" />
                            
                            <span className="text-[9px] uppercase font-mono text-emerald-400 tracking-wider font-semibold">
                              {layer.type}
                            </span>
                            <span className="text-[11px] font-bold text-white font-sans">
                              {layer.name}
                            </span>
                            <span className="text-[10px] text-gray-400 font-sans leading-relaxed">
                              {layer.desc}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
