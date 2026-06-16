import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Smartphone,
  Layers,
  Cpu,
  Settings,
  Database,
  Terminal,
  ArrowRight,
  Code,
  Activity,
  Workflow
} from 'lucide-react';

const tabs = [
  { id: 'apps', name: 'Applications', icon: Smartphone },
  { id: 'framework', name: 'Framework', icon: Layers },
  { id: 'runtime', name: 'Runtime', icon: Workflow },
  { id: 'native', name: 'Native Libs', icon: Database },
  { id: 'hal', name: 'HAL', icon: Settings },
  { id: 'kernel', name: 'Linux Kernel', icon: Terminal },
  { id: 'hardware', name: 'Hardware', icon: Cpu }
];

export default function LayerDeepDive({ onNavigateRuntime }) {
  const [activeTab, setActiveTab] = useState('apps');

  return (
    <section id="deepdive" className="py-10 md:py-14 px-4 md:px-8 border-t border-white/5 bg-[#0C0C0C] relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-2">
          <h2 className="text-2xl md:text-4xl font-bold font-sans tracking-tight text-white uppercase">
            Layer Deep Dive
          </h2>
          <p className="text-gray-400 text-sm md:text-base font-light">
            Go deeper. Select a layer below to discover the exact components, API parameters, compilers, and hardware bindings.
          </p>
        </div>

        {/* Tab Headers */}
        <div className="flex flex-wrap justify-center border-b border-white/10 gap-1.5 mb-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 border-b-2 font-medium text-xs md:text-sm transition-all ${
                  isActive
                    ? 'border-[#3DDC84] text-[#3DDC84] bg-white/5'
                    : 'border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={14} />
                <span className="font-sans font-semibold tracking-wide">{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Display */}
        <div className="min-h-[420px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch text-left"
            >
              {/* Left Column: Descriptions */}
              <div className="lg:col-span-5 flex flex-col justify-between p-4 md:p-5 glass-card rounded-2xl border-white/10 shadow-lg">
                {activeTab === 'apps' && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-white font-sans">System & User Applications</h3>
                    <p className="text-gray-300 text-sm leading-relaxed font-light">
                      This is the outermost layer of the Android operating system. Users interact with these applications directly through graphical user interfaces.
                    </p>
                    <div className="space-y-4">
                      <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                        <h4 className="text-xs font-mono text-emerald-400 font-semibold mb-1">Pre-installed (System) Apps</h4>
                        <p className="text-xs text-gray-400">Essential applications packaged by the Android Open Source Project (AOSP), such as Contacts, Dialer, Launcher, and System Settings.</p>
                      </div>
                      <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                        <h4 className="text-xs font-mono text-emerald-400 font-semibold mb-1">Third-Party User Apps</h4>
                        <p className="text-xs text-gray-400">Applications downloaded from the Google Play Store or sideloaded via APK packages. Examples include WhatsApp, Spotify, Chrome, and social applications.</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'framework' && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-white font-sans uppercase tracking-wide">Application Framework</h3>
                    <p className="text-emerald-400 text-sm font-semibold font-sans">
                      The "Middleman" between your App and the Android System.
                    </p>
                    <p className="text-gray-300 text-xs leading-relaxed font-light">
                      Your app cannot directly talk to the physical hardware. Instead, it asks the Framework for services (like opening a window, loading resources, or accessing locations).
                    </p>

                    {/* Stack Path */}
                    <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-center">
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-3">System Communication Path</span>
                      <div className="flex flex-col items-center gap-1 text-xs font-mono">
                        <span className="text-white">User Input</span>
                        <span className="text-gray-600">↓</span>
                        <span className="text-emerald-400">Your App (e.g., WhatsApp)</span>
                        <span className="text-gray-600">↓</span>
                        <span className="text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded">Application Framework</span>
                        <span className="text-gray-600">↓</span>
                        <span className="text-violet-400">Android Runtime (ART)</span>
                        <span className="text-gray-600">↓</span>
                        <span className="text-purple-400">HAL (Hardware Abstraction Layer)</span>
                        <span className="text-gray-600">↓</span>
                        <span className="text-pink-400">Linux Kernel</span>
                        <span className="text-gray-600">↓</span>
                        <span className="text-rose-400">Physical Hardware</span>
                      </div>
                    </div>

                    {/* Interview definition */}
                    <div className="p-4 rounded-xl border border-cyan-500/20 bg-cyan-500/5 shadow-[0_0_15px_rgba(6,182,212,0.05)] text-left">
                      <h4 className="text-xs uppercase font-mono tracking-widest text-cyan-400 font-semibold mb-1.5 flex items-center gap-2">
                        <Code size={12} />
                        Easy Interview Definition
                      </h4>
                      <p className="text-xs text-gray-300 leading-relaxed font-light">
                        "The Application Framework is a collection of system services and APIs that help Android applications perform common tasks—such as managing activities, windows, resources, notifications, locations, and user interfaces—without directly interacting with the hardware or kernel."
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'runtime' && (
                  <div className="space-y-5">
                    <h3 className="text-2xl font-bold text-white font-sans">Android Runtime (ART)</h3>
                    <p className="text-gray-300 text-sm leading-relaxed font-light">
                      The core engine that executes Android applications. Every app runs in its own process sandbox with its own instance of the ART execution thread.
                    </p>
                    <div className="space-y-3">
                      <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                        <h4 className="text-xs font-mono text-[#3DDC84] font-semibold mb-1">Ahead-Of-Time (AOT) Compiler</h4>
                        <p className="text-xs text-gray-400">Compiles the heaviest application methods directly into machine instructions during idle charge states, improving startup latency.</p>
                      </div>
                      <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                        <h4 className="text-xs font-mono text-[#3DDC84] font-semibold mb-1">Just-In-Time (JIT) Compiler</h4>
                        <p className="text-xs text-gray-400">Compiles app code dynamically on the fly as you run it, optimizing memory footprint and profiling hot code paths.</p>
                      </div>
                    </div>

                    <button
                      onClick={onNavigateRuntime}
                      className="w-full flex items-center justify-center gap-2 py-3 border border-purple-500/30 bg-purple-500/10 text-purple-300 hover:text-white rounded-xl hover:bg-purple-600/20 transition-all font-sans text-xs font-bold uppercase tracking-wider cursor-pointer mt-1"
                    >
                      <Zap size={14} className="text-purple-400 animate-pulse" />
                      Explore ART/DVM Runtime Sandbox
                    </button>
                  </div>
                )}

                {activeTab === 'native' && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-white font-sans">Native C/C++ Libraries</h3>
                    <p className="text-gray-300 text-sm leading-relaxed font-light">
                      Many core components (like database engines, rendering pipelines, and media decoders) are written in low-level C and C++ to minimize overhead.
                    </p>
                    <div className="space-y-4">
                      <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                        <h4 className="text-xs font-mono text-indigo-400 font-semibold mb-1">Media Framework</h4>
                        <p className="text-xs text-gray-400">Provides high-performance codecs and formats to playback or capture diverse audio and video streams.</p>
                      </div>
                      <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                        <h4 className="text-xs font-mono text-indigo-400 font-semibold mb-1">SQLite</h4>
                        <p className="text-xs text-gray-400">A robust, light, relational database engine used by all applications for storing preferences, chat messages, and data lists.</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'hal' && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-white font-sans">Hardware Abstraction Layer (HAL)</h3>
                    <p className="text-gray-300 text-sm leading-relaxed font-light">
                      HAL provides standardized interface adapters. It bridges the gap between high-level Java frameworks and the low-level C drivers running inside the Linux kernel.
                    </p>
                    <div className="space-y-4">
                      <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                        <h4 className="text-xs font-mono text-purple-400 font-semibold mb-1">Binder IPC Isolation</h4>
                        <p className="text-xs text-gray-400">Communicates via AIDL / HIDL interfaces. Separates framework process boundaries from driver modules to prevent kernel panics.</p>
                      </div>
                      <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                        <h4 className="text-xs font-mono text-purple-400 font-semibold mb-1">Vendor Implementation</h4>
                        <p className="text-xs text-gray-400">Silicon vendors (e.g. Qualcomm, MediaTek) implement HAL interfaces as shared libraries (.so files) loaded dynamically at runtime.</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'kernel' && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-white font-sans">Modified Linux Kernel</h3>
                    <p className="text-gray-300 text-sm leading-relaxed font-light">
                      The absolute foundation of the Android platform, responsible for core low-level OS tasks like memory allocation, security sandboxing, and thread isolation.
                    </p>
                    <div className="space-y-4">
                      <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                        <h4 className="text-xs font-mono text-pink-400 font-semibold mb-1">Binder Driver (/dev/binder)</h4>
                        <p className="text-xs text-gray-400">A custom Android enhancement to the Linux kernel providing highly optimized, secure inter-process communication (IPC).</p>
                      </div>
                      <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                        <h4 className="text-xs font-mono text-pink-400 font-semibold mb-1">Low Memory Killer (LMK)</h4>
                        <p className="text-xs text-gray-400">A custom driver that monitors RAM pressure and aggressively terminates low priority background applications to keep systems responsive.</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'hardware' && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-white font-sans">Physical Hardware Layer</h3>
                    <p className="text-gray-300 text-sm leading-relaxed font-light">
                      The actual electronic circuitry and integrated modules that execute logic, store data bits, and receive analog radio frequencies.
                    </p>
                    <div className="space-y-4">
                      <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                        <h4 className="text-xs font-mono text-rose-400 font-semibold mb-1">CPU Cluster (big.LITTLE)</h4>
                        <p className="text-xs text-gray-400">Combines high-performance CPU cores (heavy processing) and low-power CPU cores (idle processes) to save battery life.</p>
                      </div>
                      <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                        <h4 className="text-xs font-mono text-rose-400 font-semibold mb-1">SoC Integration</h4>
                        <p className="text-xs text-gray-400">System-on-Chip containing CPU, GPU, RAM, Baseband radio, and custom Neuromorphic processing units on a single piece of silicon.</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-white/5 text-xs text-gray-500 font-mono">
                  Category: System Internal Design
                </div>
              </div>

              {/* Right Column: Interactive Visualizations */}
              <div className="lg:col-span-7 flex flex-col justify-center items-center p-4 md:p-5 glass-card rounded-2xl border-white/10 shadow-lg relative min-h-[300px]">
                {activeTab === 'apps' && (
                  <div className="w-full space-y-6 text-center">
                    <div className="flex justify-around items-center gap-4 py-8">
                      <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl glow-green flex flex-col items-center gap-2">
                        <Smartphone size={32} />
                        <span className="text-xs font-mono">System Launcher</span>
                      </div>
                      <ArrowRight className="text-gray-600" />
                      <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-2xl glow-cyan flex flex-col items-center gap-2">
                        <Activity size={32} />
                        <span className="text-xs font-mono">Framework Service</span>
                      </div>
                    </div>
                    <div className="p-4 bg-black/40 border border-white/5 rounded-xl text-left">
                      <div className="flex items-center gap-2 text-xs font-mono text-gray-500 mb-2 border-b border-white/5 pb-2">
                        <Code size={12} />
                        <span>Manifest App Registration (AndroidManifest.xml)</span>
                      </div>
                      <pre className="text-[10px] text-gray-400 font-mono leading-relaxed overflow-x-auto">
{`<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.example.myapp">
    <uses-permission android:name="android.permission.INTERNET" />
    <application android:label="@string/app_name">
        <activity android:name=".MainActivity" android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
            </intent-filter>
        </activity>
    </application>
</manifest>`}
                      </pre>
                    </div>
                  </div>
                )}

                {activeTab === 'framework' && (
                  <div className="w-full space-y-4">
                    {/* The 8 Managers Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {[
                        { name: '1. Activity Manager', desc: 'Manages app screens and lifecycle (App Opened ➔ Minimized ➔ Closed). Tracks running tasks.' },
                        { name: '2. Window Manager', desc: 'Controls layouts. Gives browser window viewport sizes. (Without WMS, NO app UI can show!)' },
                        { name: '3. Package Manager', desc: 'Manages app installations, verifying version metadata and security permission grants.' },
                        { name: '4. Resource Manager', desc: 'Provides static application assets (raw images, icons, XML strings, colors, fonts).' },
                        { name: '5. Content Provider', desc: 'Shares data securely between apps (e.g., Browser fetching local Contacts or Photos).' },
                        { name: '6. Location Manager', desc: 'Exposes location hooks, fetching coordinates from GPS hardware chips.' },
                        { name: '7. Telephony Manager', desc: 'Exposes SIM parameters, carrier signal status, networks, and device IMEI numbers.' },
                        { name: '8. View System', desc: 'Exposes UI widgets like Buttons, TextFields, lists, check boxes, and grids.' }
                      ].map((item, index) => (
                        <div key={index} className="p-2.5 bg-white/5 border border-white/10 rounded-xl hover:border-cyan-500/30 transition-all text-left">
                          <h4 className="font-semibold text-xs text-cyan-400 font-sans">{item.name}</h4>
                          <p className="text-[10px] text-gray-400 mt-1 leading-normal font-light">{item.desc}</p>
                        </div>
                      ))}
                    </div>

                    {/* Real Browser Opening Flow */}
                    <div className="p-3 bg-black/45 border border-white/5 rounded-xl text-left space-y-2">
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block pb-1.5 border-b border-white/5">
                        Real Browser Opening Flow
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5 text-[9px] font-mono text-gray-400">
                        <span className="text-white">User Taps Browser</span>
                        <ArrowRight size={10} className="text-gray-600" />
                        <span className="text-cyan-400">Activity Manager (Start Screen)</span>
                        <ArrowRight size={10} className="text-gray-600" />
                        <span className="text-cyan-400">Window Manager (Create Window)</span>
                        <ArrowRight size={10} className="text-gray-600" />
                        <span className="text-cyan-400">View System (Build UI Widgets)</span>
                        <ArrowRight size={10} className="text-gray-600" />
                        <span className="text-cyan-400">Resource Manager (Load Assets)</span>
                        <ArrowRight size={10} className="text-gray-600" />
                        <span className="text-cyan-400">Location Manager (GPS lookup)</span>
                        <ArrowRight size={10} className="text-gray-600" />
                        <span className="text-cyan-400">Package Manager (Check Permissions)</span>
                        <ArrowRight size={10} className="text-gray-600" />
                        <span className="text-[#3DDC84] font-bold bg-[#3DDC84]/10 px-1.5 py-0.5 rounded">Browser Appears!</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'runtime' && (
                  <div className="w-full space-y-4">
                    <div className="flex justify-between items-center bg-black/40 border border-white/5 p-3 rounded-xl">
                      <div className="text-center space-y-1">
                        <div className="px-3 py-1 bg-white/5 rounded text-xs font-mono">Kotlin Code</div>
                        <span className="text-[9px] text-gray-500">.kt / .java</span>
                      </div>
                      <ArrowRight className="text-gray-600" />
                      <div className="text-center space-y-1">
                        <div className="px-3 py-1 bg-white/5 rounded text-xs font-mono">DEX Compiler</div>
                        <span className="text-[9px] text-gray-500">D8 compiler</span>
                      </div>
                      <ArrowRight className="text-gray-600" />
                      <div className="text-center space-y-1">
                        <div className="px-3 py-1 bg-white/5 rounded text-xs font-mono">DEX Bytecode</div>
                        <span className="text-[9px] text-gray-500">classes.dex</span>
                      </div>
                      <ArrowRight className="text-gray-600" />
                      <div className="text-center space-y-1">
                        <div className="px-3 py-1 bg-[#3DDC84]/20 border border-[#3DDC84]/30 rounded text-xs font-mono text-[#3DDC84]">ART VM</div>
                        <span className="text-[9px] text-gray-500">Execution</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-center">
                      <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
                        <h4 className="font-semibold text-xs text-white uppercase tracking-wider">AOT (Ahead-of-Time)</h4>
                        <p className="text-[10px] text-gray-400 mt-2">Compiles code during boot/charging states. Increases install size, but boosts runtime app speed.</p>
                      </div>
                      <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
                        <h4 className="font-semibold text-xs text-white uppercase tracking-wider">JIT (Just-in-Time)</h4>
                        <p className="text-[10px] text-gray-400 mt-2">Compiles small loops dynamically. Minimizes install disk size, but compiles during application use.</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'native' && (
                  <div className="w-full space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      {['WebKit Renderer', 'SQLite Database', 'OpenGL Graphics', 'OpenSSL Protocol'].map((lib, index) => (
                        <div key={index} className="p-3 bg-white/5 border border-white/10 rounded-xl text-left">
                          <h4 className="font-semibold text-xs text-white">{lib}</h4>
                          <p className="text-[10px] text-gray-500 mt-1">Written in high-performance native assembly C/C++ libraries.</p>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 bg-black/40 border border-white/5 rounded-xl text-left">
                      <div className="flex items-center gap-2 text-xs font-mono text-gray-500 mb-2 border-b border-white/5 pb-1.5">
                        <Code size={12} />
                        <span>Native Call Interface (JNI)</span>
                      </div>
                      <pre className="text-[10px] text-gray-400 font-mono leading-relaxed">
{`// Kotlin Native Interface (JNI) declaration
class SQLiteConnection {
    // Tells the compiler this function is implemented in native C++
    private external fun nativeOpen(path: String, openFlags: Int): Long
}`}
                      </pre>
                    </div>
                  </div>
                )}

                {activeTab === 'hal' && (
                  <div className="w-full space-y-4">
                    <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <div className="px-2.5 py-1 bg-[#3DDC84]/10 border border-[#3DDC84]/20 rounded text-[11px] font-mono text-[#3DDC84]">Java System Server</div>
                        <div className="w-12 h-0.5 bg-gradient-to-r from-emerald-500 to-purple-500" />
                        <div className="px-2.5 py-1 bg-purple-500/10 border border-purple-500/20 rounded text-[11px] font-mono text-purple-400">Camera HAL Daemon</div>
                      </div>
                      <div className="text-center">
                        <span className="text-[10px] text-gray-500 font-mono">
                          Binder IPC communicates safely via standard AIDL interface contracts.
                        </span>
                      </div>
                    </div>

                    <div className="p-3 bg-black/40 border border-white/5 rounded-xl text-left">
                      <div className="flex items-center gap-2 text-xs font-mono text-gray-500 mb-2 border-b border-white/5 pb-1.5">
                        <Code size={12} />
                        <span>AIDL Hardware Interface (.aidl)</span>
                      </div>
                      <pre className="text-[10px] text-gray-400 font-mono leading-relaxed">
{`package android.hardware.camera;
interface ICameraDevice {
    void open();
    void processCaptureRequest(in CaptureRequest request);
    void close();
}`}
                      </pre>
                    </div>
                  </div>
                )}

                {activeTab === 'kernel' && (
                  <div className="w-full space-y-4">
                    {/* Visual Binder IPC Flow */}
                    <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex flex-col gap-3">
                      <h4 className="text-[10px] font-mono text-center text-gray-500">Binder Inter-Process Communication (IPC) Flow</h4>
                      <div className="flex items-center justify-between">
                        <div className="px-2 py-0.5 bg-white/5 rounded text-[10px] font-mono">Process A</div>
                        <div className="flex-grow flex flex-col items-center px-1">
                          <span className="text-[8px] text-pink-400 font-mono">ioctls</span>
                          <div className="h-0.5 w-full bg-pink-500" />
                        </div>
                        <div className="px-2 py-0.5 bg-pink-500/15 border border-pink-500/30 rounded text-[10px] font-mono text-pink-400">Binder</div>
                        <div className="flex-grow flex flex-col items-center px-1">
                          <span className="text-[8px] text-pink-400 font-mono">mmap</span>
                          <div className="h-0.5 w-full bg-pink-500" />
                        </div>
                        <div className="px-2 py-0.5 bg-white/5 rounded text-[10px] font-mono">Process B</div>
                      </div>
                    </div>

                    <div className="p-3 bg-black/40 border border-white/5 rounded-xl text-left">
                      <div className="flex items-center gap-2 text-xs font-mono text-gray-500 mb-2 border-b border-white/5 pb-1.5">
                        <Code size={12} />
                        <span>Linux dev nodes</span>
                      </div>
                      <pre className="text-[10px] text-gray-400 font-mono leading-relaxed">
{`$ ls -l /dev/binder
crw-rw-rw- 1 root system 10, 50 2026-06-13 17:25 /dev/binder
$ cat /proc/binder/stats
# Displays ongoing IPC binder queues and threads`}
                      </pre>
                    </div>
                  </div>
                )}

                {activeTab === 'hardware' && (
                  <div className="w-full space-y-4">
                    <div className="grid grid-cols-3 gap-2.5 text-center">
                      <div className="p-2.5 bg-white/5 border border-white/10 rounded-xl">
                        <span className="text-xs font-bold text-white font-sans">Octa-Core CPU</span>
                        <span className="text-[9px] text-gray-500 block mt-1">ARM Cortex-X4</span>
                      </div>
                      <div className="p-2.5 bg-white/5 border border-white/10 rounded-xl">
                        <span className="text-xs font-bold text-white font-sans">LPDDR5X RAM</span>
                        <span className="text-[9px] text-gray-500 block mt-1">12GB memory</span>
                      </div>
                      <div className="p-2.5 bg-white/5 border border-white/10 rounded-xl">
                        <span className="text-xs font-bold text-white font-sans">UFS 4.0 Flash</span>
                        <span className="text-[9px] text-gray-500 block mt-1">256GB storage</span>
                      </div>
                    </div>

                    <div className="p-3 bg-black/40 border border-white/5 rounded-xl text-left">
                      <div className="flex items-center gap-2 text-xs font-mono text-gray-500 mb-2 border-b border-white/5 pb-1.5">
                        <Code size={12} />
                        <span>System hardware info</span>
                      </div>
                      <pre className="text-[10px] text-gray-400 font-mono leading-relaxed">
{`$ cat /proc/cpuinfo
processor       : 0
Features        : fp asimd evtstrm aes pmull sha1 sha2 crc32
CPU architecture: 8 (ARM64)`}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
