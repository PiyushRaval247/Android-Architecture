import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HelpCircle,
  CheckCircle,
  XCircle,
  Award,
  RefreshCw,
  User,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

const quizQuestions = [
  {
    question: 'Which layer communicates directly with physical device hardware drivers?',
    options: [
      { text: 'Applications Layer', isCorrect: false },
      { text: 'Application Framework', isCorrect: false },
      { text: 'Hardware Abstraction Layer (HAL)', isCorrect: true },
      { text: 'Android Runtime (ART)', isCorrect: false }
    ],
    explanation: 'The HAL provides standardized interfaces for hardware vendors to implement, bridging the gap between high-level Java frameworks and low-level kernel drivers.'
  },
  {
    question: 'Which custom driver in the Linux Kernel handles Inter-Process Communication (IPC) in Android?',
    options: [
      { text: 'Low Memory Killer', isCorrect: false },
      { text: 'Binder Driver', isCorrect: true },
      { text: 'Process Scheduler', isCorrect: false },
      { text: 'Network Socket Driver', isCorrect: false }
    ],
    explanation: 'The Binder Driver (/dev/binder) is a custom Android driver in the Linux kernel that provides optimized, memory-mapped IPC capabilities between isolated apps.'
  },
  {
    question: 'What is the default execution runtime engine used in modern Android operating systems?',
    options: [
      { text: 'Dalvik VM', isCorrect: false },
      { text: 'Android Runtime (ART)', isCorrect: true },
      { text: 'OpenJDK Virtual Machine', isCorrect: false },
      { text: 'Node Engine', isCorrect: false }
    ],
    explanation: 'ART replaced the old Dalvik VM starting in Android 5.0, using Ahead-Of-Time (AOT) and Just-In-Time (JIT) compilation to run applications faster.'
  },
  {
    question: 'Where does the Activity Manager Service reside in the Android stack?',
    options: [
      { text: 'System Applications', isCorrect: false },
      { text: 'Application Framework', isCorrect: true },
      { text: 'Native Libraries', isCorrect: false },
      { text: 'Linux Kernel', isCorrect: false }
    ],
    explanation: 'The Application Framework layer exposes services like Activity Manager, Package Manager, and Notification Manager written in Java to developers.'
  },
  {
    question: 'Which C/C++ native library is responsible for local relational databases in Android?',
    options: [
      { text: 'OpenGL ES', isCorrect: false },
      { text: 'OpenSSL', isCorrect: false },
      { text: 'SQLite', isCorrect: true },
      { text: 'Blink Renderer', isCorrect: false }
    ],
    explanation: 'SQLite is integrated directly into the Native Libraries layer, providing applications with high-performance local database storing capabilities.'
  },
  {
    question: 'Which compiler in modern Android Runtime (ART) is used for Just-in-Time compilation?',
    options: [
      { text: 'JIT Compiler', isCorrect: true },
      { text: 'AOT Compiler', isCorrect: false },
      { text: 'Jack & Jill Compiler', isCorrect: false },
      { text: 'GCC Compiler', isCorrect: false }
    ],
    explanation: 'ART uses a hybrid compilation model combining Ahead-Of-Time (AOT) compiler (for initial install/dex2oat) and JIT compiler to profile and optimize apps while they run.'
  },
  {
    question: 'What is the primary role of the Hardware Abstraction Layer (HAL)?',
    options: [
      { text: 'Run Java virtual machine bytecode', isCorrect: false },
      { text: 'Define standard interfaces for hardware vendors without exposing the underlying driver logic', isCorrect: true },
      { text: 'Manage file system block sector allocation', isCorrect: false },
      { text: 'Route web socket requests between apps', isCorrect: false }
    ],
    explanation: 'The HAL defines standard interfaces (typically in AIDL or HIDL) for hardware device classes, decoupling framework services from physical drivers.'
  },
  {
    question: 'Which Linux Kernel subsystem manages process scheduling and CPU resource allocation in Android?',
    options: [
      { text: 'Process Scheduler', isCorrect: true },
      { text: 'Android Runtime (ART)', isCorrect: false },
      { text: 'OpenGL ES', isCorrect: false },
      { text: 'Activity Manager', isCorrect: false }
    ],
    explanation: 'The Linux Kernel\'s core Process Scheduler is responsible for managing process threads and distributing CPU core time among active system tasks.'
  },
  {
    question: 'What is the security model of Android applications regarding process isolation?',
    options: [
      { text: 'All applications share the same Linux User ID (UID)', isCorrect: false },
      { text: 'Each application is assigned a unique Linux User ID (UID) and runs in its own sandboxed process', isCorrect: true },
      { text: 'Applications execute directly in kernel space', isCorrect: false },
      { text: 'Security is handled entirely by the Google Play Store app', isCorrect: false }
    ],
    explanation: 'Android\'s application sandbox relies on Linux user-based security. Each application is assigned a unique UID and runs in an isolated process.'
  },
  {
    question: 'Which Native Library is used by the Media Framework to compose overlapping graphic layers onto the display panel?',
    options: [
      { text: 'SQLite', isCorrect: false },
      { text: 'SurfaceFlinger (Surface Manager)', isCorrect: true },
      { text: 'libc', isCorrect: false },
      { text: 'FreeType', isCorrect: false }
    ],
    explanation: 'SurfaceFlinger is the system compositor that accepts graphics buffers from multiple sources, composes them, and sends them to the display subsystem.'
  },
  {
    question: 'Which subsystem layer in the Android stack handles Dalvik Executable (DEX) bytecode parsing and runtime JIT profile compilation?',
    options: [
      { text: 'Native Libraries', isCorrect: false },
      { text: 'Application Framework', isCorrect: false },
      { text: 'Android Runtime (ART)', isCorrect: true },
      { text: 'Linux Kernel', isCorrect: false }
    ],
    explanation: 'The Android Runtime (ART) is the virtual machine environment that compiles and runs DEX bytecode on Android.'
  },
  {
    question: 'What type of kernel does the Android Operating System run on?',
    options: [
      { text: 'Mach microkernel', isCorrect: false },
      { text: 'Modified Linux Kernel', isCorrect: true },
      { text: 'Hybrid Windows NT kernel', isCorrect: false },
      { text: 'Bare-metal Hypervisor', isCorrect: false }
    ],
    explanation: 'Android is built on top of a modified version of the Linux Kernel, which handles process scheduling, memory management, and security.'
  },
  {
    question: 'What is the primary language used to write the Android Application Framework APIs?',
    options: [
      { text: 'C++', isCorrect: false },
      { text: 'Assembly', isCorrect: false },
      { text: 'Java/Kotlin', isCorrect: true },
      { text: 'Python', isCorrect: false }
    ],
    explanation: 'The Application Framework APIs (like ActivityManager, PackageManager, etc.) are written in Java and Kotlin, exposing Java interfaces to app developers.'
  },
  {
    question: 'Which Native C++ library is utilized by Android to handle high-performance 2D and 3D graphics rendering?',
    options: [
      { text: 'OpenGL ES', isCorrect: true },
      { text: 'SQLite', isCorrect: false },
      { text: 'OpenSSL', isCorrect: false },
      { text: 'WebKit', isCorrect: false }
    ],
    explanation: 'OpenGL ES (Open Graphics Library for Embedded Systems) is a cross-platform API for 2D/3D computer graphics used in Android.'
  },
  {
    question: 'Which system service in the Application Framework layer is responsible for managing the window layout of applications?',
    options: [
      { text: 'Activity Manager', isCorrect: false },
      { text: 'Window Manager Service (WMS)', isCorrect: true },
      { text: 'Package Manager', isCorrect: false },
      { text: 'Notification Manager', isCorrect: false }
    ],
    explanation: 'The Window Manager Service coordinates the placement, size, and layout of windows on the screen.'
  },
  {
    question: 'Which custom Linux Kernel driver is used to reclaim RAM by killing low-priority background processes when the system is under memory pressure?',
    options: [
      { text: 'Process Scheduler', isCorrect: false },
      { text: 'Binder IPC Driver', isCorrect: false },
      { text: 'Low Memory Killer (LMK)', isCorrect: true },
      { text: 'Display Framebuffer Driver', isCorrect: false }
    ],
    explanation: 'The Low Memory Killer (LMK) monitors physical memory levels and kills background apps with low process priorities (oom_adj) to keep the device responsive.'
  },
  {
    question: 'What format are Android application files compiled into before they can be executed by the Android Runtime?',
    options: [
      { text: 'Java Class files (.class)', isCorrect: false },
      { text: 'Dalvik Executable files (.dex)', isCorrect: true },
      { text: 'Shared object binaries (.so)', isCorrect: false },
      { text: 'Mach-O executable', isCorrect: false }
    ],
    explanation: 'Java/Kotlin source files are first compiled to `.class` files, then converted to Dalvik Executable (`.dex`) format, which is optimized for resource-constrained devices.'
  },
  {
    question: 'Which command-line compiler utility is responsible for translating DEX bytecode into native ARM machine code (OAT files) during installation or charging idle times?',
    options: [
      { text: 'javac', isCorrect: false },
      { text: 'dex2oat', isCorrect: true },
      { text: 'd8 compiler', isCorrect: false },
      { text: 'gradle', isCorrect: false }
    ],
    explanation: 'The `dex2oat` utility compiles DEX bytecode into native machine code (Ahead-of-Time compilation), saving CPU cycles and battery during execution.'
  },
  {
    question: 'Which security mechanism prevents a compromised app from reading data from another app\'s internal database?',
    options: [
      { text: 'Network Firewalls', isCorrect: false },
      { text: 'Application Sandbox with Unique Linux UIDs', isCorrect: true },
      { text: 'Google Play Protect verification', isCorrect: false },
      { text: 'Biometric Lock Screen', isCorrect: false }
    ],
    explanation: 'Android\'s application sandbox assigns a unique Linux User ID (UID) to every app. Linux file permissions isolate each app\'s storage space so others cannot access it.'
  },
  {
    question: 'Which interface definition language is standard in modern Android (Android 10+) to define HAL interface contracts between vendor packages and system servers?',
    options: [
      { text: 'XML Schema', isCorrect: false },
      { text: 'Protocol Buffers', isCorrect: false },
      { text: 'AIDL / HIDL', isCorrect: true },
      { text: 'JSON Schema', isCorrect: false }
    ],
    explanation: 'AIDL (Android Interface Definition Language) and HIDL (HAL Interface Definition Language) define the contracts for Binder-based IPC communication between framework services and HAL daemons.'
  },
  {
    question: 'What is the purpose of the \'System Server\' process in Android?',
    options: [
      { text: 'Route browser traffic through a proxy', isCorrect: false },
      { text: 'Host most of the system services like ActivityManager and PackageManager', isCorrect: true },
      { text: 'Manage physical RAM sectors directly in CPU cache', isCorrect: false },
      { text: 'Provide a virtual keyboard interface', isCorrect: false }
    ],
    explanation: 'The System Server is the core framework process that starts up and hosts key Java system services that apps bind to for system services.'
  },
  {
    question: 'Which Linux device node represents the custom Binder driver used for Android IPC communication?',
    options: [
      { text: '/dev/graphics/fb0', isCorrect: false },
      { text: '/dev/null', isCorrect: false },
      { text: '/dev/binder', isCorrect: true },
      { text: '/dev/input/event0', isCorrect: false }
    ],
    explanation: 'The `/dev/binder` device node is the driver endpoint that processes use via `ioctl` system calls to communicate securely and efficiently.'
  },
  {
    question: 'Which native library is responsible for parsing font curves and rendering typography cleanly in Android apps?',
    options: [
      { text: 'FreeType', isCorrect: true },
      { text: 'WebKit', isCorrect: false },
      { text: 'SurfaceFlinger', isCorrect: false },
      { text: 'SQLite', isCorrect: false }
    ],
    explanation: 'FreeType is a high-performance native library used in Android to render typography and fonts.'
  },
  {
    question: 'Which framework component monitors and broadcasts changes in device battery levels and charging states?',
    options: [
      { text: 'Battery Manager Service', isCorrect: true },
      { text: 'Telephony Manager', isCorrect: false },
      { text: 'Activity Manager', isCorrect: false },
      { text: 'Location Manager', isCorrect: false }
    ],
    explanation: 'The Battery Manager Service tracks the battery\'s charge level, health, temperature, and broadcasts system intents like ACTION_BATTERY_CHANGED.'
  },
  {
    question: 'What is the primary advantage of Ahead-of-Time (AOT) compilation over Just-in-Time (JIT) compilation in ART?',
    options: [
      { text: 'Decreases application installation sizes', isCorrect: false },
      { text: 'Faster execution speeds and lower power consumption at app startup', isCorrect: true },
      { text: 'Eliminates the need for RAM allocations', isCorrect: false },
      { text: 'Works without a Linux Kernel', isCorrect: false }
    ],
    explanation: 'AOT pre-compiles code into native instructions, so the processor can execute the binary directly without spending time and power on JIT compilation at runtime.'
  }
];

export default function Quiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [showCertificate, setShowCertificate] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [certificateGenerated, setCertificateGenerated] = useState(false);

  const currentQuestion = quizQuestions[currentIdx];
  const totalQuestions = quizQuestions.length;

  const handleOptionSelect = (idx) => {
    if (hasSubmitted) return;
    setSelectedOptIdx(idx);
  };

  const handleSubmit = () => {
    if (selectedOptIdx === null || hasSubmitted) return;
    setHasSubmitted(true);

    const isCorrect = currentQuestion.options[selectedOptIdx].isCorrect;
    if (isCorrect) {
      setScore((prev) => prev + 4); // 4 points per question (25 * 4 = 100)
    }
  };

  const handleNext = () => {
    if (currentIdx < totalQuestions - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOptIdx(null);
      setHasSubmitted(false);
    } else {
      setShowCertificate(true);
    }
  };

  const resetQuiz = () => {
    setCurrentIdx(0);
    setSelectedOptIdx(null);
    setHasSubmitted(false);
    setScore(0);
    setShowCertificate(false);
    setStudentName('');
    setCertificateGenerated(false);
  };

  return (
    <section id="quiz" className="py-10 md:py-14 px-4 md:px-8 border-t border-white/5 bg-[#0A0A0A] relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-2">
          <h2 className="text-2xl md:text-4xl font-bold font-sans tracking-tight text-white uppercase flex items-center justify-center gap-3">
            <HelpCircle className="text-[#3DDC84]" size={28} />
            Knowledge Quiz
          </h2>
          <p className="text-gray-400 text-sm md:text-base font-light">
            Test your understanding of the Android stack. Complete the quiz to earn your official learning certificate.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {!showCertificate ? (
            /* Quiz Cards */
            <div className="glass-card rounded-2xl p-4 md:p-5 border-white/10 shadow-xl text-left">
              {/* Question Progress bar */}
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-mono text-gray-500 font-semibold uppercase">
                  Question {currentIdx + 1} of {totalQuestions}
                </span>
                <span className="text-xs font-mono text-[#3DDC84] font-semibold">
                  Score: {score} pts
                </span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mb-5">
                <div
                  className="h-full bg-[#3DDC84] transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / totalQuestions) * 100}%` }}
                />
              </div>

              {/* Question text */}
              <h3 className="text-lg md:text-xl font-bold text-white font-sans leading-tight mb-5">
                {currentQuestion.question}
              </h3>

              {/* Options Grid */}
              <div className="grid grid-cols-1 gap-2 mb-6">
                {currentQuestion.options.map((opt, idx) => {
                  const isSelected = selectedOptIdx === idx;
                  const isCorrect = opt.isCorrect;

                  let borderClass = 'border-white/10 bg-white/5 hover:border-white/20';
                  if (isSelected && !hasSubmitted) borderClass = 'border-[#3DDC84] bg-[#3DDC84]/5 text-white';
                  if (hasSubmitted) {
                    if (isCorrect) borderClass = 'border-emerald-500 bg-emerald-500/10 text-emerald-400 font-bold';
                    else if (isSelected && !isCorrect) borderClass = 'border-rose-500 bg-rose-500/10 text-rose-400';
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleOptionSelect(idx)}
                      disabled={hasSubmitted}
                      className={`w-full p-3 rounded-xl border text-left text-xs md:text-sm font-medium font-sans flex items-center justify-between transition-all ${borderClass}`}
                    >
                      <span>{opt.text}</span>
                      {hasSubmitted && isCorrect && <CheckCircle size={18} className="text-emerald-400 flex-shrink-0" />}
                      {hasSubmitted && isSelected && !isCorrect && <XCircle size={18} className="text-rose-400 flex-shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Action Area (Submit / Next) */}
              <div className="flex justify-between items-center pt-4 border-t border-white/5">
                <div>
                  {hasSubmitted && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-xs text-gray-400 max-w-md"
                    >
                      <strong className="text-white">Explanation: </strong>
                      {currentQuestion.explanation}
                    </motion.div>
                  )}
                </div>

                <div className="flex-shrink-0 ml-4">
                  {!hasSubmitted ? (
                    <button
                      onClick={handleSubmit}
                      disabled={selectedOptIdx === null}
                      className="px-6 py-3 bg-[#3DDC84] text-black font-semibold rounded-lg hover:bg-[#3DDC84]/80 transition-colors disabled:opacity-40 disabled:pointer-events-none"
                    >
                      Submit Answer
                    </button>
                  ) : (
                    <button
                      onClick={handleNext}
                      className="flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      {currentIdx < totalQuestions - 1 ? 'Next Question' : 'View Results'}
                      <ArrowRight size={16} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Results & Certificate Generation Screen */
            <div className="glass-card rounded-2xl p-6 md:p-10 border-white/10 shadow-xl text-center space-y-8">
              {!certificateGenerated ? (
                /* Name Input Form */
                <div className="max-w-md mx-auto space-y-6">
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-[#3DDC84] rounded-full w-16 h-16 flex items-center justify-center mx-auto glow-green">
                    <Award size={32} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-white font-sans">Quiz Completed!</h3>
                    <p className="text-gray-400 text-sm">
                      You scored <strong className="text-[#3DDC84]">{score}%</strong> ({score / 4} of {totalQuestions} correct). Enter your name to generate your certificate.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="relative">
                      <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                      <input
                        type="text"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder="Your Full Name"
                        className="w-full pl-12 pr-4 py-3 bg-black border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#3DDC84]"
                      />
                    </div>
                    <button
                      onClick={() => setCertificateGenerated(true)}
                      disabled={!studentName.trim()}
                      className="w-full py-3 bg-[#3DDC84] text-black font-bold rounded-xl hover:bg-emerald-400 transition-colors disabled:opacity-40 disabled:pointer-events-none font-sans"
                    >
                      Generate Certificate
                    </button>
                  </div>
                </div>
              ) : (
                /* Glowing Certificate output card */
                <div className="space-y-8 max-w-2xl mx-auto">
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-8 rounded-2xl bg-gradient-to-br from-zinc-950 to-zinc-900 border-2 border-[#3DDC84] shadow-2xl relative overflow-hidden select-text text-left"
                  >
                    {/* Glowing background shapes */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#3DDC84]/5 rounded-full blur-2xl pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />

                    {/* Certificate Header */}
                    <div className="flex justify-between items-start border-b border-[#3DDC84]/20 pb-6 mb-6">
                      <div>
                        <h4 className="text-xl font-bold font-sans tracking-wide text-white uppercase">
                          Certificate of Achievement
                        </h4>
                        <p className="text-[10px] text-gray-500 font-mono mt-1">
                          Android Open Source Platform (AOSP) Interactive Guide
                        </p>
                      </div>
                      <ShieldCheck size={40} className="text-[#3DDC84]" />
                    </div>

                    {/* Certification body */}
                    <div className="space-y-4 my-8">
                      <p className="text-xs uppercase tracking-widest text-[#3DDC84] font-mono font-semibold">
                        This document certifies that
                      </p>
                      <h2 className="text-3xl md:text-4xl font-extrabold text-white font-sans tracking-tight">
                        {studentName}
                      </h2>
                      <p className="text-gray-400 text-sm leading-relaxed font-light">
                        has successfully completed the Android Architecture learning modules, mastering concepts across system services, hardware binders, JIT compilation compiles, and the Linux kernel driver lifecycle.
                      </p>
                    </div>

                    {/* Footer values */}
                    <div className="flex justify-between items-end border-t border-white/5 pt-6 mt-8">
                      <div>
                        <span className="text-[10px] text-gray-500 font-mono block">DATE OF COMPLETION</span>
                        <span className="text-xs font-semibold text-gray-300 font-sans mt-0.5 block">
                          {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-gray-500 font-mono block">VERIFIED GRADE</span>
                        <span className="text-xs font-bold text-[#3DDC84] font-mono mt-0.5 block">
                          PASS / {score}% SCORE
                        </span>
                      </div>
                    </div>
                  </motion.div>

                  <div className="flex justify-center gap-4">
                    <button
                      onClick={resetQuiz}
                      className="px-6 py-2.5 rounded-lg border border-white/10 hover:bg-white/5 text-gray-300 hover:text-white font-semibold text-sm flex items-center gap-2"
                    >
                      <RefreshCw size={14} />
                      Retake Quiz
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
