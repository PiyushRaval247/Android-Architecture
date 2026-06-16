import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Smartphone,
  Layers,
  Cpu,
  Settings,
  Database,
  Terminal,
  Play,
  Pause,
  RotateCcw,
  Info,
  ArrowRight,
  Workflow,
  Code,
  Shield,
  Radio,
  Tv
} from 'lucide-react';

// Scenario steps mapping specific pills
const scenarios = [
  {
    id: 'website',
    name: '1. Browse Website',
    desc: 'Trace the lifecycle of rendering a webpage from user request to physical display output.',
    steps: [
      {
        pillId: 'browser',
        layer: 'applications',
        title: 'Browser App',
        whatItDoes: 'Provides the front-facing user interface that handles page request loops.',
        example: 'User taps URL bar ➔ Types "wikipedia.org" ➔ Presses enter.',
        withoutIt: '❌ Users cannot surf the web directly on the device.',
        code: `// MainActivity.kt - Browser launch
urlInput.setOnEditorActionListener { _, _, _ ->
    webView.loadUrl("https://wikipedia.org")
}`,
        details: 'Android applications are sandboxed. The browser process runs under its own Linux User ID (UID), isolating its memory space.',
        visual: 'typing'
      },
      {
        pillId: 'view_sys',
        layer: 'framework',
        title: 'View System',
        whatItDoes: 'Creates UI components representing widgets (Buttons, Text inputs, list displays).',
        example: 'Browser address bar, backward buttons, and search forms all come from View System.',
        withoutIt: '❌ Apps cannot build basic buttons, lists, or text boxes.',
        code: `// View.kt - dispatchTouchEvent
fun dispatchTouchEvent(event: MotionEvent): Boolean {
    if (mOnTouchListener != null && mOnTouchListener.onTouch(this, event)) {
        return true
    }
    return onTouchEvent(event)
}`,
        details: 'Exposes widgets like Button, TextView, and RecyclerView. Measures UI layouts and draws Canvas frames.',
        visual: 'layout'
      },
      {
        pillId: 'window_mgr',
        layer: 'framework',
        title: 'Window Manager',
        whatItDoes: 'Controls where and how UI components are displayed on the physical screen.',
        example: 'Browser Screen ➔ Address Bar ➔ Tabs ➔ Web Page. Gives browser a window viewport.',
        withoutIt: '❌ Apps cannot render any user interface (blank screen).',
        code: `// WindowManagerService.kt - addWindow
fun addWindow(session: Session, client: IWindow, attrs: WindowManager.LayoutParams) {
    val win = WindowState(this, session, client, attrs)
    mWindowMap[client.asBinder()] = win
}`,
        details: 'Coordinates window placements, layering the status bar, app views, and lock screens, communicating with SurfaceFlinger.',
        visual: 'window'
      },
      {
        pillId: 'art_dvm',
        layer: 'runtime',
        title: 'ART / DVM Runtime',
        whatItDoes: 'Compiles and executes Dalvik bytecode into optimized native machine code.',
        example: 'Compiles webView.loadUrl() into binary CPU execution threads.',
        withoutIt: '❌ Application logical code cannot run on the device processor.',
        code: `# Android Runtime Compilation
$ dex2oat --dex-file=classes.dex --oat-file=base.odex --instruction-set=arm64
# Compile Result: 145 methods compiled AOT`,
        details: 'ART executes classes.dex. It compiles methods to binary using Ahead-Of-Time (AOT) and JIT strategies.',
        visual: 'compile'
      },
      {
        pillId: 'webkit',
        layer: 'libraries',
        title: 'WebKit Native Library',
        whatItDoes: 'Native C++ engine that parses web files and compiles DOM render trees.',
        example: 'Downloads HTML/CSS ➔ Parses layout tags ➔ Displays web sections.',
        withoutIt: '❌ The browser cannot render visual websites, showing only raw HTML text.',
        code: `// html_parser.cpp - Webkit parsing
void HTMLDocumentParser::parseDocumentFragment(const String& source) {
    DocumentWriter* writer = document()->writer();
    writer->addData(source);
}`,
        details: 'Chromium Blink/V8 engines are compiled as native shared libraries and linked to Java WebView APIs via JNI.',
        visual: 'html'
      },
      {
        pillId: 'wifi_drvr',
        layer: 'kernel',
        title: 'WiFi Kernel Driver',
        whatItDoes: 'Controls WiFi transceiver hardware chip to send and receive wireless network packets.',
        example: 'Requests page resources from wireless router ➔ Downloads files.',
        withoutIt: '❌ Mobile device has no internet access via wireless signals.',
        code: `// wlan_drv.c - Send socket packet
static int wlan_hard_start_xmit(struct sk_buff *skb, struct net_device *dev) {
    struct wlan_private *priv = netdev_priv(dev);
    return wlan_tx_packet(priv, skb);
}`,
        details: 'Manages sockets and interrupts, scheduling baseband network packets in system buffers (sk_buff).',
        visual: 'wifi'
      },
      {
        pillId: 'disp_drvr',
        layer: 'kernel',
        title: 'Display Driver',
        whatItDoes: 'Communicates with screen display controllers to light up screen panel pixels.',
        example: 'Flushes web render framebuffer registers onto physical OLED panels.',
        withoutIt: '❌ Phone screen displays nothing (remains blank).',
        code: `// fbmem.c - Display Framebuffer write
static int fb_pan_display(struct fb_var_screeninfo *var, struct fb_info *info) {
    // Update display memory address offsets for VSYNC
    return fb_pan(info, var->xoffset, var->yoffset);
}`,
        details: 'Controls frame refresh lines using VSYNC. Communicates via /dev/graphics/fb0 mapping frames.',
        visual: 'display'
      }
    ]
  },
  {
    id: 'contact',
    name: '2. Save a Contact',
    desc: 'Trace how adding a phone contact writes data to your local sqlite database.',
    steps: [
      {
        pillId: 'contacts',
        layer: 'applications',
        title: 'Contacts App',
        whatItDoes: 'User-facing application that manages dialing profiles and contact cards.',
        example: 'Tap "+" button ➔ Enter name "John Doe" ➔ Tap Save.',
        withoutIt: '❌ Users cannot visually record or access their contact lists.',
        code: `// AddContactActivity.kt
val values = ContentValues().apply {
    put(ContactsContract.RawContacts.DISPLAY_NAME, "John Doe")
}
contentResolver.insert(RawContacts.CONTENT_URI, values)`,
        details: 'Launches activity views to query display listings and send content updates to database providers.',
        visual: 'input'
      },
      {
        pillId: 'content_prov',
        layer: 'framework',
        title: 'Content Provider',
        whatItDoes: 'Exposes secure APIs to share and query database data between applications.',
        example: 'Browser reading your contacts profile list to autocomplete forms.',
        withoutIt: '❌ Applications cannot securely access or share data tables.',
        code: `// ContactsProvider.kt - insert
override fun insert(uri: Uri, values: ContentValues?): Uri? {
    checkPermission(Manifest.permission.WRITE_CONTACTS)
    val rowId = mDb.insert(CONTACTS_TABLE, null, values)
    return ContentUris.withAppendedId(uri, rowId)
}`,
        details: 'Checks permissions at runtime, acting as a gateway overlay above local sqlite databases.',
        visual: 'database'
      },
      {
        pillId: 'sqlite',
        layer: 'libraries',
        title: 'SQLite C++ Library',
        whatItDoes: 'Lightweight database engine that compiles SQL queries to record tables.',
        example: 'Writes contact row parameters into local relational database cells.',
        withoutIt: '❌ System cannot save structured text tables, losing configs.',
        code: `// sqlite3.c - Insert query compiled
INSERT INTO raw_contacts (display_name, phone_number)
VALUES ('John Doe', '+15550199');
-- Executed in native C++ engine --`,
        details: 'Exposes native high-performance C/C++ engine storage tools called directly via JNI libraries.',
        visual: 'sql'
      },
      {
        pillId: 'flash_mem',
        layer: 'kernel',
        title: 'Flash Memory Driver',
        whatItDoes: 'Writes compiled sqlite file updates into raw physical flash sectors.',
        example: 'Writes name values onto physical NAND flash memory storage gates.',
        withoutIt: '❌ All contact updates are wiped instantly when the phone reboots.',
        code: `// mtdblock.c - Write to flash block
static int mtdblock_writesect(struct mtd_info *mtd, unsigned long block, char *buf) {
    return mtd->write(mtd, block * mtd->erasesize, mtd->erasesize, &retlen, buf);
}`,
        details: 'Kernel MTD storage driver maps files to blocks, managing flash gate sector wear leveling.',
        visual: 'write'
      }
    ]
  },
  {
    id: 'call',
    name: '3. Make Phone Call',
    desc: 'Trace how a dialed call requests cell connections and routes microphones.',
    steps: [
      {
        pillId: 'phone',
        layer: 'applications',
        title: 'Phone App',
        whatItDoes: 'User-facing dialing dashboard managing SIM calls and contact dial lists.',
        example: 'Type phone number ➔ Tap Green Call icon.',
        withoutIt: '❌ Users cannot place outbound voice calls visually.',
        code: `// PhoneDialerActivity.kt
val callIntent = Intent(Intent.ACTION_CALL).apply {
    data = Uri.parse("tel:5550199")
}
startActivity(callIntent)`,
        details: 'App registers key dials and sends start-activity intents to background telephone Managers.',
        visual: 'dial'
      },
      {
        pillId: 'telephony_mgr',
        layer: 'framework',
        title: 'Telephony Manager',
        whatItDoes: 'Coordinates network connectivity, SIM profiles, and telecommunication signals.',
        example: 'Checks signal strength bars ➔ Identifies carrier network ➔ Places call.',
        withoutIt: '❌ Applications cannot query SIM states, carrier IDs, or place phone calls.',
        code: `// TelephonyManagerService.kt
fun dial(number: String) {
    checkCallPermission()
    mPhoneInterfaceManager.dial(number) // Request radio layer
}`,
        details: 'Bridges framework managers to baseband radio interfaces. Manages SIM IMSI numbers and voice audio channels.',
        visual: 'telephony'
      },
      {
        pillId: 'ipc_drvr',
        layer: 'kernel',
        title: 'IPC Binder Driver',
        whatItDoes: 'Directs secure communications between separate application sandboxes.',
        example: 'Forwards phone call commands from Dialer app process to Telephony service daemon.',
        withoutIt: '❌ Application sandboxes cannot communicate, crashing app pipelines.',
        code: `// binder.c - IPC transaction
ioctl(binder_fd, BINDER_WRITE_READ, &bwr);
// Packet routed from PhoneProcess -> TelephonyServiceDaemon`,
        details: 'Custom Android driver (/dev/binder) managing secure, high-speed inter-process communication.',
        visual: 'binder'
      },
      {
        pillId: 'audio_drvr',
        layer: 'kernel',
        title: 'Audio Driver',
        whatItDoes: 'Coordinates voice signals between microphone and speaker hardware channels.',
        example: 'Streams vocal sound waves directly to DAC speaker chips.',
        withoutIt: '❌ No voice or alert signals can be captured or played.',
        code: `// snd_soc_audio.c - Audio route
static int soc_audio_dma_start(struct snd_pcm_substream *substream) {
    // Start streaming PCM stream directly to speaker DAC hardware
    return dma_start(substream);
}`,
        details: 'Kernel ALSA driver interfaces with audio controllers, scheduling DMA streaming sample buffers.',
        visual: 'audio'
      }
    ]
  },
  {
    id: 'video',
    name: '4. Play Video',
    desc: 'Trace how rendering a video stream decodes frames and updates the screen.',
    steps: [
      {
        pillId: 'browser',
        layer: 'applications',
        title: 'Video Player App',
        whatItDoes: 'Application player UI handling media lists and streams.',
        example: 'Taps play button on an online promo.mp4 clip.',
        withoutIt: '❌ Users cannot open or stream any media files.',
        code: `// VideoPlayerActivity.kt
videoView.setVideoPath("https://android.com/promo.mp4")
videoView.start()`,
        details: 'Runs visual overlays. Coordinates stream playback callbacks with native decoders.',
        visual: 'video_play'
      },
      {
        pillId: 'view_sys',
        layer: 'framework',
        title: 'View System',
        whatItDoes: 'Draws UI templates representing control menus, timelines, and play buttons.',
        example: 'Measures margins for timeline sliders ➔ Positions play buttons.',
        withoutIt: '❌ Applications cannot outline interface layouts.',
        code: `// ViewRootImpl.kt - performTraversals
private fun performTraversals() {
    performMeasure(childWidthMeasureSpec, childHeightMeasureSpec)
    performLayout(lp, mWidth, mHeight)
    performDraw()
}`,
        details: 'Exposes structural component parameters, measuring margins and dispatching redraw commands.',
        visual: 'measure'
      },
      {
        pillId: 'media_fw',
        layer: 'libraries',
        title: 'Media Framework',
        whatItDoes: 'C++ shared media codec libraries that decode compressed video formats.',
        example: 'Decodes raw video stream files into separate frame buffer pictures.',
        withoutIt: '❌ System cannot read compressed formats, raising play errors.',
        code: `// stagefright.cpp - Video decode
status_t Stagefright::read(MediaBuffer **buffer) {
    mCodec->decode(mSource, buffer);
    return OK;
}`,
        details: 'Stagefright library acts as a C++ codec wrapper compiled for fast hardware decoding pipelines.',
        visual: 'decode'
      },
      {
        pillId: 'surf_mgr',
        layer: 'libraries',
        title: 'Surface Manager (SurfaceFlinger)',
        whatItDoes: 'Composes different overlapping visuals (status bar, layout, video) into one composite screen frame.',
        example: 'Blends movie frame surface, volume control slider, and system alert overlays.',
        withoutIt: '❌ Screen cannot combine multiple window views simultaneously.',
        code: `// SurfaceFlinger.cpp - Compose layers
void SurfaceFlinger::composeSurfaces() {
    for (const auto& layer : mDrawingState.layersInRenderOrder) {
        layer->draw(renderEngine);
    }
}`,
        details: 'SurfaceFlinger interacts with Hardware Composer (HWC) to send layers directly to screen memory.',
        visual: 'compose'
      },
      {
        pillId: 'opengl',
        layer: 'libraries',
        title: 'OpenGL ES C++ Library',
        whatItDoes: 'Accelerates graphics computations utilizing GPU instructions.',
        example: 'Scales video frames to fit dimensions and applies real-time filters.',
        withoutIt: '❌ UI transitions and rendering animations are laggy.',
        code: `// render.cpp - OpenGL drawing
glUseProgram(gProgram);
glBindTexture(GL_TEXTURE_2D, textureId);
glDrawArrays(GL_TRIANGLE_STRIP, 0, 4);`,
        details: 'Directly compiles graphics vertex streams targeting GPU core calculation hardware.',
        visual: 'gpu'
      },
      {
        pillId: 'disp_drvr',
        layer: 'kernel',
        title: 'Display Driver',
        whatItDoes: 'Controls the display interface timing registers to render frames cleanly.',
        example: 'Routes screen pixels in sync with VSYNC hardware clock signals at 60Hz.',
        withoutIt: '❌ Display remains frozen or suffers from screen tearing.',
        code: `// vsync_drv.c - Sync screen
static void vsync_timer_callback(unsigned long data) {
    drm_handle_vblank(dev, pipe);
    // VSYNC interrupt fired -> display frame
}`,
        details: 'Listens to vblank events. Buffers render output channels targeting `/dev/graphics/fb0`.',
        visual: 'vsync'
      }
    ]
  }
];

const componentUsageMap = {
  home: "Launcher app showing your main home screen and app icons.",
  contacts: "App displaying saved friend profiles, phone numbers, and emails.",
  phone: "App managing calls, dialing keypads, and voicemail logs.",
  browser: "App to access and render internet websites.",
  act_mgr: "Activity Manager: Tracks app screen status and active lifecycles.",
  window_mgr: "Window Manager: Controls sizing and layering of view windows.",
  content_prov: "Content Provider: Safely shares database lists between apps.",
  view_sys: "View System: Exposes UI elements like Buttons, TextViews, and RecyclerViews.",
  pkg_mgr: "Package Manager: Manages installs, package details, and permissions.",
  telephony_mgr: "Telephony Manager: Handles call routing, carrier state, and SIM info.",
  res_mgr: "Resource Manager: Manages layout strings, images, colors, and fonts.",
  loc_mgr: "Location Manager: Connects applications to physical GPS satellites.",
  surf_mgr: "Surface Manager: SurfaceFlinger overlays app layers into a single frame.",
  media_fw: "Media Framework: Native C++ codecs to decode audio and video formats.",
  sqlite: "SQLite: Small database engine to write local relational data.",
  opengl: "OpenGL ES: Native graphics library accelerating 2D/3D visual styles.",
  freetype: "FreeType: Native font rendering engine that displays text curves.",
  webkit: "WebKit: Native HTML/CSS web parser engine used in web rendering.",
  sgl: "SGL: Vector graphics engine compiling primary drawing lines.",
  ssl: "SSL: Secure network library managing SSL/TLS keys.",
  libc: "libc: Standard C library managing primary system allocations.",
  core_libs: "Core Libraries: Standard Java APIs (strings, lists, utilities).",
  art_dvm: "ART / DVM: Execution VM that translates Dalvik bytecode to binary.",
  disp_drvr: "Display Driver: Routes pixel buffers from framebuffer to display panel.",
  cam_drvr: "Camera Driver: Kernel driver power-feeding CMOS image sensors.",
  flash_mem: "Flash Memory: Manages read/write buffers targeting NAND memory chips.",
  ipc_drvr: "IPC Binder: Coordinates inter-process communication between apps.",
  key_drvr: "Keypad Driver: Kernel driver capturing keyboard presses and touch sensors.",
  wifi_drvr: "WiFi Driver: Standard driver streaming baseband router packages.",
  audio_drvr: "Audio Driver: Kernel ALSA driver managing speaker and microphone DACs.",
  power_mgr: "Power Manager: Adjusts CPU frequencies and displays to save battery."
};

const layerUsageMap = {
  applications: "Applications Layer: The topmost layer holding user-facing apps (like WhatsApp, Contacts, Phone, or Browser) that run in sandboxed processes.",
  framework: "Application Framework: The middleman exposing Java/Kotlin system services and APIs so apps can interact with the OS without directly talking to hardware.",
  libraries: "Libraries: High-performance C/C++ native engines executing database queries, browser page compiling, graphics rendering, and audio conversions.",
  runtime: "Android Runtime (ART): The VM engine containing standard core API libraries and compilation frameworks (AOT/JIT) that translate DEX bytecode to native code.",
  kernel: "Linux Kernel: The core operating system driver layer managing RAM allocations, process threads, binder communications, and hardware driver modules."
};

export default function ArchitectureOverview() {
  const [activeScenarioId, setActiveScenarioId] = useState(scenarios[0].id);
  const [currentStep, setCurrentStep] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [tooltip, setTooltip] = useState({ show: false, x: 0, y: 0, title: '', content: '' });
  const [hoveredItem, setHoveredItem] = useState(null);

  const activeScenario = scenarios.find((s) => s.id === activeScenarioId);

  const handleMouseEnterLayer = (e, layerId) => {
    setHoveredItem({
      type: 'layer',
      id: layerId,
      target: e.currentTarget
    });
  };

  const handleMouseLeaveLayer = (e, layerId) => {
    setHoveredItem((prev) => {
      if (prev && prev.type === 'layer' && prev.id === layerId) {
        return null;
      }
      return prev;
    });
  };

  const handleMouseEnterComponent = (e, componentId, layerId) => {
    e.stopPropagation();
    setHoveredItem({
      type: 'component',
      id: componentId,
      layerId: layerId,
      target: e.currentTarget
    });
  };

  const handleMouseLeaveComponent = (e, componentId, layerId) => {
    e.stopPropagation();
    const layerEl = e.currentTarget.closest('.layer-container');
    setHoveredItem((prev) => {
      if (prev && prev.type === 'component' && prev.id === componentId) {
        if (layerEl) {
          return {
            type: 'layer',
            id: layerId,
            target: layerEl
          };
        }
        return null;
      }
      return prev;
    });
  };

  useEffect(() => {
    if (!hoveredItem || !hoveredItem.target) {
      setTooltip((prev) => ({ ...prev, show: false }));
      return;
    }

    const rect = hoveredItem.target.getBoundingClientRect();
    const section = document.getElementById('overview');
    const sectionRect = section ? section.getBoundingClientRect() : { left: 0, top: 0 };

    const elementLeftRelativeToSection = rect.left - sectionRect.left;
    const elementTopRelativeToSection = rect.top - sectionRect.top;

    const viewportX = rect.left + rect.width / 2;
    const clampedViewportX = Math.max(138, Math.min(window.innerWidth - 138, viewportX));
    const finalX = clampedViewportX - sectionRect.left;
    const finalY = elementTopRelativeToSection - 10;

    let title = '';
    let content = '';

    if (hoveredItem.type === 'layer') {
      const layerNames = {
        applications: 'Applications Layer',
        framework: 'Application Framework Layer',
        libraries: 'Libraries Layer',
        runtime: 'Android Runtime Layer',
        kernel: 'Linux Kernel Layer'
      };
      title = layerNames[hoveredItem.id] || '';
      content = layerUsageMap[hoveredItem.id] || '';
    } else if (hoveredItem.type === 'component') {
      const compNameMap = {
        home: 'Home App',
        contacts: 'Contacts App',
        phone: 'Phone App',
        browser: 'Browser App',
        act_mgr: 'Activity Manager',
        window_mgr: 'Window Manager',
        content_prov: 'Content Provider',
        view_sys: 'View System',
        pkg_mgr: 'Package Manager',
        telephony_mgr: 'Telephony Manager',
        res_mgr: 'Resource Manager',
        loc_mgr: 'Location Manager',
        surf_mgr: 'Surface Manager',
        media_fw: 'Media Framework',
        sqlite: 'SQLite',
        opengl: 'OpenGL ES',
        freetype: 'FreeType',
        webkit: 'WebKit',
        sgl: 'SGL',
        ssl: 'SSL',
        libc: 'libc',
        core_libs: 'Core Libraries',
        art_dvm: 'ART / DVM',
        disp_drvr: 'Display Driver',
        cam_drvr: 'Camera Driver',
        flash_mem: 'Flash Memory',
        ipc_drvr: 'IPC Binder',
        key_drvr: 'Keypad Driver',
        wifi_drvr: 'WiFi Driver',
        audio_drvr: 'Audio Driver',
        power_mgr: 'Power Manager'
      };
      title = compNameMap[hoveredItem.id] || '';
      content = componentUsageMap[hoveredItem.id] || '';
    }

    setTooltip({
      show: true,
      x: finalX,
      y: finalY,
      title,
      content
    });
  }, [hoveredItem]);

  useEffect(() => {
    setCurrentStep(-1);
    setIsPlaying(false);
  }, [activeScenarioId]);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev < activeScenario.steps.length - 1) {
            return prev + 1;
          } else {
            setIsPlaying(false);
            return -1; // reset
          }
        });
      }, 3500); // 3.5s delay to read deep dive
    }
    return () => clearInterval(interval);
  }, [isPlaying, activeScenario]);

  const handleNext = () => {
    if (currentStep < activeScenario.steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setCurrentStep(-1);
    }
  };

  const handlePrev = () => {
    if (currentStep > -1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const activeStep = currentStep > -1 ? activeScenario.steps[currentStep] : null;
  const activePillId = activeStep ? activeStep.pillId : null;

  // Helper check status of pills
  const isPillActive = (pillId) => activePillId === pillId;
  const isPillPassed = (pillId) => {
    if (currentStep === -1) return false;
    const activeIndex = activeScenario.steps.findIndex((s) => s.pillId === pillId);
    return activeIndex > -1 && activeIndex < currentStep;
  };

  const getPillClass = (pillId, layerColor) => {
    const active = isPillActive(pillId);
    const passed = isPillPassed(pillId);
    if (active) {
      return `border-${layerColor} bg-${layerColor}/20 text-white font-bold scale-105 shadow-[0_0_20px_rgba(61,220,132,0.2)] ring-2 ring-[#3DDC84]/40`;
    }
    if (passed) {
      return `border-[#A855F7]/40 bg-[#A855F7]/10 text-purple-300`;
    }
    return 'border-white/10 bg-white/5 text-gray-400 hover:border-white/20';
  };

  return (
    <section id="overview" className="py-10 md:py-14 px-4 md:px-8 border-t border-white/5 bg-[#0C0C0C] relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-6 space-y-3">
          <h2 className="text-2xl md:text-4xl font-bold font-sans tracking-tight text-white uppercase">
            Interactive Architecture Diagram
          </h2>
          <p className="text-gray-400 text-sm md:text-base font-light">
            An interactive replication of the classic Android architecture model. Select a process scenario to trace its execution across all layers.
          </p>
        </div>

        {/* Scenario selectors */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {scenarios.map((scen) => (
            <button
              key={scen.id}
              onClick={() => setActiveScenarioId(scen.id)}
              className={`px-4 py-2.5 rounded-xl font-semibold text-xs transition-all hover:scale-105 active:scale-95 ${
                activeScenarioId === scen.id
                  ? 'bg-[#3DDC84] text-black shadow-lg shadow-emerald-500/10'
                  : 'glass-card border-white/10 hover:border-white/20 text-gray-300'
              }`}
            >
              {scen.name}
            </button>
          ))}
        </div>

        {/* Simulator controls */}
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-3 mb-4 p-3 glass-card rounded-xl border-white/10">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-mono text-gray-400">
              Active Scenario: <strong className="text-white">{activeScenario.name}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`px-3 py-1.5 rounded-lg font-bold text-xs flex items-center gap-1.5 transition-all ${
                isPlaying ? 'bg-amber-500/20 text-amber-400' : 'bg-[#3DDC84]/20 text-[#3DDC84]'
              }`}
            >
              {isPlaying ? <Pause size={12} /> : <Play size={12} />}
              {isPlaying ? 'Pause Auto' : 'Auto Play'}
            </button>
            <button
              onClick={handlePrev}
              disabled={currentStep === -1}
              className="px-2.5 py-1.5 bg-white/5 border border-white/10 text-gray-400 rounded-lg text-xs hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none"
            >
              Prev
            </button>
            <button
              onClick={handleNext}
              className="px-3 py-1.5 bg-white text-black font-bold rounded-lg text-xs hover:bg-gray-200"
            >
              {currentStep === activeScenario.steps.length - 1 ? 'Reset' : 'Next Step'}
            </button>
          </div>
        </div>

        {/* Grid and Details Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch max-w-6xl mx-auto">
          {/* Classic Diagram (Left 8 columns) */}
          <div className="lg:col-span-8 space-y-3.5 p-4 glass-card rounded-2xl border-white/5 shadow-2xl bg-black/40 relative flex flex-col justify-between">
            <div className="absolute inset-0 bg-grid-lines rounded-3xl pointer-events-none opacity-40" />

            {/* Glowing bus connection track (visualizing signal flow) */}
            <div className="absolute left-2.5 top-8 bottom-8 w-0.5 bg-gradient-to-b from-[#3DDC84] via-[#06B6D4] to-[#EC4899] opacity-20 hidden md:block" />

            {/* 1. APPLICATIONS LAYER */}
            <div 
              className="layer-container border border-emerald-500/10 rounded-xl p-3 pt-5 bg-emerald-500/2 relative transition-colors duration-300 hover:bg-emerald-500/5 cursor-help"
              onMouseEnter={(e) => handleMouseEnterLayer(e, 'applications')}
              onMouseLeave={(e) => handleMouseLeaveLayer(e, 'applications')}
            >
              <span
                className="absolute top-1 left-3 text-[10px] uppercase font-mono tracking-widest text-emerald-400 font-bold border-b border-dashed border-emerald-500/20"
              >
                Applications
              </span>
              <div className="grid grid-cols-4 gap-2 pt-4">
                {[
                  { id: 'home', name: 'Home' },
                  { id: 'contacts', name: 'Contacts' },
                  { id: 'phone', name: 'Phone' },
                  { id: 'browser', name: 'Browser' }
                ].map((p) => (
                  <div
                    key={p.id}
                    onMouseEnter={(e) => handleMouseEnterComponent(e, p.id, 'applications')}
                    onMouseLeave={(e) => handleMouseLeaveComponent(e, p.id, 'applications')}
                    className={`py-1.5 px-1 border rounded-lg text-center text-xs font-semibold font-sans transition-all duration-300 relative overflow-hidden cursor-help ${getPillClass(
                      p.id,
                      'emerald-400'
                    )}`}
                  >
                    {isPillActive(p.id) && (
                      <motion.div
                        layoutId="active-glow-pill"
                        className="absolute inset-0 bg-emerald-500/10 animate-pulse"
                      />
                    )}
                    {p.name}
                  </div>
                ))}
              </div>
            </div>

            {/* 2. APPLICATION FRAMEWORK LAYER */}
            <div 
              className="layer-container border border-cyan-500/10 rounded-xl p-3 pt-5 bg-cyan-500/2 relative transition-colors duration-300 hover:bg-cyan-500/5 cursor-help"
              onMouseEnter={(e) => handleMouseEnterLayer(e, 'framework')}
              onMouseLeave={(e) => handleMouseLeaveLayer(e, 'framework')}
            >
              <span
                className="absolute top-1 left-3 text-[10px] uppercase font-mono tracking-widest text-cyan-400 font-bold border-b border-dashed border-cyan-500/20"
              >
                Application Framework
              </span>
              <div className="grid grid-cols-4 gap-2 pt-4">
                {[
                  { id: 'act_mgr', name: 'Activity Manager' },
                  { id: 'window_mgr', name: 'Window Manager' },
                  { id: 'content_prov', name: 'Content Provider' },
                  { id: 'view_sys', name: 'View System' },
                  { id: 'pkg_mgr', name: 'Package Manager' },
                  { id: 'telephony_mgr', name: 'Telephony Manager' },
                  { id: 'res_mgr', name: 'Resource Manager' },
                  { id: 'loc_mgr', name: 'Location Manager' }
                ].map((p) => (
                  <div
                    key={p.id}
                    onMouseEnter={(e) => handleMouseEnterComponent(e, p.id, 'framework')}
                    onMouseLeave={(e) => handleMouseLeaveComponent(e, p.id, 'framework')}
                    className={`py-1.5 px-1 border rounded-lg text-center text-[10px] md:text-xs font-semibold font-sans leading-tight transition-all duration-300 relative overflow-hidden cursor-help ${getPillClass(
                      p.id,
                      'cyan-400'
                    )}`}
                  >
                    {isPillActive(p.id) && (
                      <motion.div
                        layoutId="active-glow-pill"
                        className="absolute inset-0 bg-cyan-500/10 animate-pulse"
                      />
                    )}
                    {p.name}
                  </div>
                ))}
              </div>
            </div>

            {/* 3. LIBRARIES & RUNTIME LAYER (Side-by-side) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Libraries (Left column) */}
              <div 
                className="layer-container md:col-span-8 border border-blue-500/10 rounded-xl p-3 pt-5 bg-blue-500/2 relative transition-colors duration-300 hover:bg-blue-500/5 cursor-help"
                onMouseEnter={(e) => handleMouseEnterLayer(e, 'libraries')}
                onMouseLeave={(e) => handleMouseLeaveLayer(e, 'libraries')}
              >
                <span
                  className="absolute top-1 left-3 text-[10px] uppercase font-mono tracking-widest text-blue-400 font-bold border-b border-dashed border-blue-500/20"
                >
                  Libraries
                </span>
                <div className="grid grid-cols-3 gap-1.5 pt-4">
                  {[
                    { id: 'surf_mgr', name: 'Surface Manager' },
                    { id: 'media_fw', name: 'Media Framework' },
                    { id: 'sqlite', name: 'SQLite' },
                    { id: 'opengl', name: 'OpenGL ES' },
                    { id: 'freetype', name: 'FreeType' },
                    { id: 'webkit', name: 'WebKit' },
                    { id: 'sgl', name: 'SGL' },
                    { id: 'ssl', name: 'SSL' },
                    { id: 'libc', name: 'libc' }
                  ].map((p) => (
                    <div
                      key={p.id}
                      onMouseEnter={(e) => handleMouseEnterComponent(e, p.id, 'libraries')}
                      onMouseLeave={(e) => handleMouseLeaveComponent(e, p.id, 'libraries')}
                      className={`py-1 px-1 border rounded-lg text-center text-[10px] font-semibold font-sans leading-tight transition-all duration-300 relative overflow-hidden cursor-help ${getPillClass(
                        p.id,
                        'blue-400'
                      )}`}
                    >
                      {isPillActive(p.id) && (
                        <motion.div
                          layoutId="active-glow-pill"
                          className="absolute inset-0 bg-blue-500/10 animate-pulse"
                        />
                      )}
                      {p.name}
                    </div>
                  ))}
                </div>
              </div>

              {/* Android Runtime (Right column) */}
              <div 
                className="layer-container md:col-span-4 border border-violet-500/10 rounded-xl p-3 pt-5 bg-violet-500/2 relative flex flex-col justify-between transition-colors duration-300 hover:bg-violet-500/5 cursor-help"
                onMouseEnter={(e) => handleMouseEnterLayer(e, 'runtime')}
                onMouseLeave={(e) => handleMouseLeaveLayer(e, 'runtime')}
              >
                <span
                  className="absolute top-1 left-3 text-[10px] uppercase font-mono tracking-widest text-violet-400 font-bold border-b border-dashed border-violet-500/20"
                >
                  Android Runtime
                </span>
                <div className="flex flex-col gap-1.5 pt-4 h-full justify-around">
                  {[
                    { id: 'core_libs', name: 'Core Libraries' },
                    { id: 'art_dvm', name: 'ART / DVM' }
                  ].map((p) => (
                    <div
                      key={p.id}
                      onMouseEnter={(e) => handleMouseEnterComponent(e, p.id, 'runtime')}
                      onMouseLeave={(e) => handleMouseLeaveComponent(e, p.id, 'runtime')}
                      className={`py-1.5 px-1 border rounded-lg text-center text-xs font-semibold font-sans transition-all duration-300 flex-grow flex items-center justify-center relative overflow-hidden cursor-help ${getPillClass(
                        p.id,
                        'violet-400'
                      )}`}
                    >
                      {isPillActive(p.id) && (
                        <motion.div
                          layoutId="active-glow-pill"
                          className="absolute inset-0 bg-violet-500/10 animate-pulse"
                        />
                      )}
                      {p.name}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. LINUX KERNEL LAYER */}
            <div 
              className="layer-container border border-pink-500/10 rounded-xl p-3 pt-5 bg-pink-500/2 relative transition-colors duration-300 hover:bg-pink-500/5 cursor-help"
              onMouseEnter={(e) => handleMouseEnterLayer(e, 'kernel')}
              onMouseLeave={(e) => handleMouseLeaveLayer(e, 'kernel')}
            >
              <span
                className="absolute top-1 left-3 text-[10px] uppercase font-mono tracking-widest text-pink-400 font-bold border-b border-dashed border-pink-500/20"
              >
                Linux Kernel
              </span>
              <div className="grid grid-cols-4 gap-2 pt-4">
                {[
                  { id: 'disp_drvr', name: 'Display Driver' },
                  { id: 'cam_drvr', name: 'Camera Driver' },
                  { id: 'flash_mem', name: 'Flash Memory' },
                  { id: 'ipc_drvr', name: 'IPC Binder' },
                  { id: 'key_drvr', name: 'Keypad Driver' },
                  { id: 'wifi_drvr', name: 'WiFi Driver' },
                  { id: 'audio_drvr', name: 'Audio Driver' },
                  { id: 'power_mgr', name: 'Power Manager' }
                ].map((p) => (
                  <div
                    key={p.id}
                    onMouseEnter={(e) => handleMouseEnterComponent(e, p.id, 'kernel')}
                    onMouseLeave={(e) => handleMouseLeaveComponent(e, p.id, 'kernel')}
                    className={`py-1.5 px-1 border rounded-lg text-center text-[10px] md:text-xs font-semibold font-sans leading-tight transition-all duration-300 relative overflow-hidden cursor-help ${getPillClass(
                      p.id,
                      'pink-400'
                    )}`}
                  >
                    {isPillActive(p.id) && (
                      <motion.div
                        layoutId="active-glow-pill"
                        className="absolute inset-0 bg-pink-500/10 animate-pulse"
                      />
                    )}
                    {p.name}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Deep Dive Steps Description Panel (Right 4 columns) */}
          <div className="lg:col-span-4 h-full min-h-[460px]">
            <AnimatePresence mode="wait">
              {currentStep === -1 ? (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass-card rounded-2xl p-4 md:p-5 text-left border-white/10 h-full flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="p-2 bg-white/5 border border-white/10 rounded-xl text-[#3DDC84] w-fit">
                      <Info size={20} />
                    </div>
                    <h3 className="text-lg font-bold font-sans text-white uppercase tracking-wide">Flow Overview</h3>
                    <p className="text-gray-400 text-xs md:text-sm font-light leading-relaxed">
                      {activeScenario.desc}
                    </p>
                    <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-[11px] text-gray-500 leading-relaxed space-y-1">
                      <span className="font-mono text-[#3DDC84] font-semibold block uppercase tracking-wider">Instructions:</span>
                      <p>Click "Next Step" or "Auto Play" to trace the execution steps. The active components inside the diagram layout will illuminate to map the process pathway.</p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="glass-card rounded-2xl p-4 md:p-5 text-left border-[#3DDC84]/20 h-full flex flex-col justify-between shadow-2xl relative"
                >
                  <div className="space-y-4">
                    {/* Step Title Header */}
                    <div>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] uppercase font-mono font-semibold text-[#3DDC84] tracking-widest">
                          Step {currentStep + 1} of {activeScenario.steps.length}
                        </span>
                        <span className="text-[9px] font-mono font-bold uppercase text-gray-500">
                          {activeStep.layer}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold font-sans text-white mt-1">
                        {activeStep.title}
                      </h3>
                    </div>

                    {/* Step explanation */}
                    <div className="space-y-4 text-xs md:text-sm font-sans">
                      <div className="space-y-1">
                        <span className="text-[#3DDC84] font-semibold uppercase tracking-wider text-[9px] block">What it does?</span>
                        <p className="text-gray-200 leading-relaxed font-light">{activeStep.whatItDoes}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-cyan-400 font-semibold uppercase tracking-wider text-[9px] block">Example:</span>
                        <p className="text-gray-300 leading-relaxed font-light">{activeStep.example}</p>
                      </div>
                      {activeStep.withoutIt && (
                        <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-xs font-medium leading-relaxed font-mono">
                          {activeStep.withoutIt}
                        </div>
                      )}
                    </div>

                    {/* Animated Step-Specific Visual Widget */}
                    <div className="p-3 rounded-xl bg-black/50 border border-white/5 min-h-[90px] flex flex-col justify-center items-center relative overflow-hidden select-none">
                      {/* Typing simulation */}
                      {activeStep.visual === 'typing' && (
                        <div className="text-center font-mono space-y-2">
                          <div className="text-xs text-gray-500">Address Bar Input</div>
                          <div className="text-sm font-bold text-[#3DDC84] px-4 py-1.5 border border-[#3DDC84]/20 bg-[#3DDC84]/5 rounded animate-pulse">
                            wikipedia.org/wiki/Android
                          </div>
                        </div>
                      )}

                      {/* View System layout hierarchy */}
                      {activeStep.visual === 'layout' && (
                        <div className="w-full text-[10px] font-mono space-y-1 text-cyan-400">
                          <div>DecorView [0,0,1080,2400]</div>
                          <div className="pl-3">└─ LinearLayout</div>
                          <div className="pl-6 text-white font-bold">└─ WebView [active]</div>
                        </div>
                      )}

                      {/* Window bounds visual */}
                      {activeStep.visual === 'window' && (
                        <div className="relative w-24 h-16 border-2 border-dashed border-cyan-400/40 rounded flex flex-col justify-between p-1 bg-cyan-400/5">
                          <div className="h-2 w-full bg-cyan-400/30 rounded" />
                          <div className="flex-grow flex items-center justify-center">
                            <span className="text-[8px] text-cyan-400 font-mono">App Layer View</span>
                          </div>
                          <div className="h-2 w-full bg-cyan-400/30 rounded" />
                        </div>
                      )}

                      {/* Compile compilation progress animation */}
                      {activeStep.visual === 'compile' && (
                        <div className="w-full space-y-2 text-left">
                          <div className="flex justify-between items-center text-[10px] font-mono text-purple-400">
                            <span>dex2oat runtime</span>
                            <span className="animate-pulse">COMPILING...</span>
                          </div>
                          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <motion.div
                              animate={{ width: ['0%', '100%'] }}
                              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                              className="h-full bg-purple-500"
                            />
                          </div>
                        </div>
                      )}

                      {/* HTML DOM Tree visual */}
                      {activeStep.visual === 'html' && (
                        <div className="flex items-center gap-2 text-xs font-mono text-blue-400">
                          <div className="p-2 border border-blue-500/20 bg-blue-500/5 rounded">HTML</div>
                          <ArrowRight size={10} />
                          <div className="p-2 border border-blue-500/20 bg-blue-500/5 rounded">DOM Tree</div>
                          <ArrowRight size={10} />
                          <div className="p-2 border border-[#3DDC84]/20 bg-[#3DDC84]/5 text-[#3DDC84] rounded">Render</div>
                        </div>
                      )}

                      {/* WiFi packets animation */}
                      {activeStep.visual === 'wifi' && (
                        <div className="flex flex-col items-center gap-2">
                          <Radio size={24} className="text-pink-400 animate-bounce" />
                          <span className="text-[9px] font-mono text-pink-400 bg-pink-500/10 px-2 py-0.5 rounded">
                            wlan0 TX: 1250 B/s
                          </span>
                        </div>
                      )}

                      {/* Display buffers update visual */}
                      {activeStep.visual === 'display' && (
                        <div className="flex flex-col items-center gap-1.5 text-pink-400">
                          <Tv size={24} className="animate-pulse" />
                          <span className="text-[9px] font-mono font-bold bg-pink-500/10 px-2 py-0.5 rounded">
                            MSM Framebuffer Active
                          </span>
                        </div>
                      )}

                      {/* Save Contact raw input */}
                      {activeStep.visual === 'input' && (
                        <div className="text-center font-mono space-y-1">
                          <div className="text-[10px] text-gray-500">Contact Payload</div>
                          <div className="text-xs text-white">{"{ name: 'John Doe', tel: '5550199' }"}</div>
                        </div>
                      )}

                      {/* Database icon pulse */}
                      {activeStep.visual === 'database' && (
                        <div className="relative">
                          <span className="animate-ping absolute inset-0 rounded-full bg-cyan-400 opacity-30" />
                          <div className="p-4 bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 rounded-full">
                            <Database size={24} />
                          </div>
                        </div>
                      )}

                      {/* SQL compilation logs */}
                      {activeStep.visual === 'sql' && (
                        <div className="text-left w-full font-mono text-[9px] text-blue-400 leading-tight space-y-1">
                          <div>sqlite&gt; BEGIN TRANSACTION;</div>
                          <div className="text-white">sqlite&gt; INSERT INTO contacts VALUES (1, 'John Doe');</div>
                          <div>sqlite&gt; COMMIT;</div>
                        </div>
                      )}

                      {/* Write sector sector animation */}
                      {activeStep.visual === 'write' && (
                        <div className="flex items-center gap-3 font-mono text-[10px] text-pink-400">
                          <Cpu size={24} className="animate-spin" style={{ animationDuration: '4s' }} />
                          <div>Sector 0x7e8: WRITTEN</div>
                        </div>
                      )}

                      {/* Dial numbers keypad */}
                      {activeStep.visual === 'dial' && (
                        <div className="text-sm font-bold text-emerald-400 font-mono animate-pulse">
                          Calling +1 555-0199...
                        </div>
                      )}

                      {/* Telephony signal bars */}
                      {activeStep.visual === 'telephony' && (
                        <div className="flex items-end gap-1 h-8">
                          {[...Array(5)].map((_, i) => (
                            <div
                              key={i}
                              className={`w-1.5 rounded-full bg-cyan-400`}
                              style={{ height: `${(i + 1) * 20}%`, opacity: 0.3 + (i * 0.15) }}
                            />
                          ))}
                        </div>
                      )}

                      {/* Binder driver transfer */}
                      {activeStep.visual === 'binder' && (
                        <div className="flex items-center gap-2 text-xs font-mono text-purple-400">
                          <span>Client</span>
                          <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 rounded animate-pulse" />
                          <span>Server</span>
                        </div>
                      )}

                      {/* Audio sound waves */}
                      {activeStep.visual === 'audio' && (
                        <div className="flex gap-1 items-end h-8">
                          {[...Array(6)].map((_, i) => (
                            <motion.div
                              key={i}
                              animate={{ height: [4, 28, 4] }}
                              transition={{ repeat: Infinity, duration: 0.6 + i * 0.15, ease: 'easeInOut' }}
                              className="w-1.5 bg-pink-500 rounded-full"
                            />
                          ))}
                        </div>
                      )}

                      {/* Video play thumbnail layout */}
                      {activeStep.visual === 'video_play' && (
                        <div className="w-20 h-12 bg-emerald-500/10 border border-emerald-500/30 rounded flex items-center justify-center text-emerald-400">
                          ▶ Video Stream
                        </div>
                      )}

                      {/* Measure boxes */}
                      {activeStep.visual === 'measure' && (
                        <div className="flex gap-2">
                          <div className="w-10 h-10 border border-cyan-400/30 bg-cyan-400/5 rounded flex items-center justify-center text-[8px] text-cyan-400 font-mono">
                            width
                          </div>
                          <div className="w-10 h-10 border border-cyan-400/30 bg-cyan-400/5 rounded flex items-center justify-center text-[8px] text-cyan-400 font-mono">
                            height
                          </div>
                        </div>
                      )}

                      {/* Decode frames progress */}
                      {activeStep.visual === 'decode' && (
                        <div className="w-full text-center space-y-1 text-blue-400 font-mono text-[10px]">
                          <div>Stagefright H.264 Decoder</div>
                          <div className="text-white font-bold animate-pulse">Frame #142 decoded</div>
                        </div>
                      )}

                      {/* Compose layers mockup */}
                      {activeStep.visual === 'compose' && (
                        <div className="relative w-16 h-10 border border-blue-400/40 bg-blue-500/5 rounded">
                          <div className="absolute inset-1 border border-cyan-400/40 bg-cyan-500/5 rounded" />
                          <div className="absolute inset-2 border border-emerald-400/40 bg-emerald-500/5 rounded" />
                        </div>
                      )}

                      {/* OpenGL GPU stats */}
                      {activeStep.visual === 'gpu' && (
                        <div className="flex items-center gap-3 text-blue-400 font-mono text-[10px]">
                          <Cpu size={24} className="animate-spin" style={{ animationDuration: '6s' }} />
                          <div>GPU Load: 45%</div>
                        </div>
                      )}

                      {/* Vsync signal tracker */}
                      {activeStep.visual === 'vsync' && (
                        <div className="flex flex-col items-center gap-1">
                          <div className="flex gap-1.5">
                            {[...Array(3)].map((_, i) => (
                              <div key={i} className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-ping" style={{ animationDelay: `${i * 300}ms` }} />
                            ))}
                          </div>
                          <span className="text-[9px] font-mono text-pink-400">VSYNC Event: 60Hz</span>
                        </div>
                      )}
                    </div>

                    {/* Developer code / log trace snippet */}
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-mono text-gray-500 border-b border-white/5 pb-1.5">
                        <Code size={12} />
                        <span>Code Trace / Config Command</span>
                      </div>
                      <pre className="p-2 rounded-lg bg-black font-mono text-[9px] text-[#3DDC84] overflow-x-auto leading-relaxed border border-white/5 break-all max-h-[90px] select-all">
                        {activeStep.code}
                      </pre>
                    </div>

                    {/* Technical details context */}
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-gray-500 uppercase font-semibold">Under the hood</span>
                      <p className="text-gray-400 font-light text-[10px] md:text-[11px] leading-relaxed">
                        {activeStep.details}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5">
                    <span className="text-[9px] font-mono text-gray-600 block mb-2 uppercase tracking-wider font-semibold">
                      Pipeline Tracing
                    </span>
                    <div className="flex flex-wrap gap-1 items-center">
                      {activeScenario.steps.map((st, idx) => (
                        <React.Fragment key={idx}>
                          <span
                            className={`text-[8px] font-mono px-1.5 py-0.5 rounded ${
                              idx === currentStep
                                ? 'bg-[#3DDC84]/20 text-[#3DDC84] font-bold border border-[#3DDC84]/20'
                                : idx < currentStep
                                ? 'bg-purple-500/10 text-purple-400 line-through opacity-40'
                                : 'bg-white/5 text-gray-600'
                            }`}
                          >
                            {st.title}
                          </span>
                          {idx < activeScenario.steps.length - 1 && (
                            <ArrowRight size={8} className="text-gray-700" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Futuristic Floating Tooltip Overlay */}
      {tooltip.show && (
        <div
          style={{
            position: 'absolute',
            left: `${tooltip.x}px`,
            top: `${tooltip.y}px`,
            transform: 'translate(-50%, -100%)',
          }}
          className="z-[9999] pointer-events-none w-64 p-3.5 rounded-xl border border-cyan-500/40 bg-black/95 backdrop-blur-md text-left shadow-2xl glow-cyan"
        >
          <h5 className="text-xs font-bold text-white font-sans">{tooltip.title}</h5>
          <p className="text-[10px] text-cyan-400 font-mono mt-0.5 tracking-wider uppercase font-semibold">Interactive Spec</p>
          <p className="text-[10px] text-gray-300 font-sans mt-2 leading-relaxed font-light">{tooltip.content}</p>
        </div>
      )}
    </section>
  );
}
