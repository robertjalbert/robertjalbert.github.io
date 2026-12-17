// ============================================================================
// ROBERT ALBERT — PERSONAL SHOWROOM, LAB & R&D ARCHIVE DATA
// Tip: Press Ctrl + Shift + A (or Cmd + Shift + A) anywhere on the site to
// open the hidden Author Content Studio for live previews & file downloads.
// ============================================================================

window.SITE_CONFIG = {
  name: "Robert Albert",
  location: "Rawalpindi & Islamabad",
  vibe: "Built from scratch with code, coffee, and curiosity.",
  heroHeadline: "Where late-night ideas turn into glowing hardware, living code & visual stories.",
  heroSubheadline:
    "Welcome to my personal showroom — a living collection of home-grown electronics, autonomous cloud software, custom audio & optical rigs, photography, film, and original Urdu poetry.",
  links: {
    flickr: "https://www.flickr.com/photos/robertalbert/",
    pixoto: "https://www.pixoto.com/r0bb133"
  }
};

window.PROJECTS = [
  // ==========================================================================
  // 1. COMPLETED BUILDS (15)
  // ==========================================================================
  {
    id: "P-02",
    title: "ESP32-S3 Ambient Lamp & 450-LED Smart TV Bias-Lighting Rig",
    category: "IoT & Hardware",
    status: "COMPLETED",
    featured: true,
    timeline: "Nov – Dec 2026",
    media: {
      type: "image",
      src: "assets/previews/esp32-tv-bias.jpg",
      alt: "Smart TV glowing with addressable 12V RGB bias lighting in a dark room"
    },
    summary:
      "A custom Wi-Fi microcontroller lighting controller with its own built-in color-wheel web app, paired with a 5-meter, 450-LED addressable light halo mounted behind the living-room TV.",
    stack: ["ESP32-S3", "12V WS2811 (450 LEDs)", "400W Power Supply", "C++ / PlatformIO", "HTML5 Color Wheel"],
    highlights: [
      "Programmed an ESP32-S3 chip to broadcast its own instant offline control dashboard—complete with a touch color wheel, brightness slider, and 8 mood presets—requiring zero internet or third-party cloud apps.",
      "Mounted and calibrated a 5-meter, 450-LED (150-zone) 12V addressable strip behind the Smart TV on a dedicated 400W power supply for rich dark-room contrast and reduced eye strain.",
      "Built dual-mode compatibility across both the microcontroller output and Bluetooth mobile app control with planned cut-lines for future room expansion."
    ],
    engineeringWins: [
      "Cured flash memory bootloops and mobile captive-portal drops with 60ms command throttling.",
      "Solved signal-direction wiring, shared ground references, 3-LED-per-chip grouping, and swapped BRG color channels."
    ],
    nextMilestone: ""
  },
  {
    id: "P-01",
    title: "5-Channel Autonomous Cloud Video & Storytelling Studio",
    category: "Automation & Software",
    status: "COMPLETED",
    featured: true,
    timeline: "Dec 2026 — Running 24/7",
    media: {
      type: "image",
      src: "assets/previews/cloud-media-studio.jpg",
      alt: "Autonomous cloud video rendering waveforms and storyboards"
    },
    summary:
      "A self-running cloud production studio that researches topics, writes scripts, records lifelike English and Urdu voiceovers, edits video & captions, and publishes daily episodes automatically.",
    stack: ["Python", "GitHub Actions", "Neural Voice Synthesis", "FFmpeg Video Engine", "Cloud Archival"],
    highlights: [
      "Built an end-to-end automated pipeline powering five distinct storytelling channels across untold history, AI breakthroughs, Urdu history, Urdu tech, and comic/film lore—with over 100 episodes produced.",
      "Runs on four cloud schedules: daily short-form episodes, 4x/week long-form documentaries, a 30-minute breaking-news trend watcher, and a multi-part countdown series.",
      "Automatically archives finished master videos to cloud drive storage and prunes temporary build files to stay lean indefinitely."
    ],
    engineeringWins: [
      "Added multi-voice fallback engines and per-episode crash isolation so a single network hiccup never halts the daily broadcast.",
      "Balanced API daily upload quotas using smart staggered release windows."
    ],
    nextMilestone: ""
  },
  {
    id: "P-03",
    title: "24/7 Dual-Camera Home Security Display (Upcycled Vintage Tablet)",
    category: "Networking & Security",
    status: "COMPLETED",
    featured: true,
    timeline: "Dec 2026",
    media: {
      type: "image",
      src: "assets/previews/security-monitor.jpg",
      alt: "Compact wall-desk tablet streaming dual live security cameras"
    },
    summary:
      "Brought a decade-old 1 GB RAM Android tablet back from retirement as a dedicated, always-on split-screen security monitor streaming entirely inside the home network.",
    stack: ["Tablet Upcycling", "Local RTSP / ONVIF", "ADB System Strip", "LAN Firewall Isolation"],
    highlights: [
      "Cleared out 71 background bloatware apps without rooting—freeing 97% of internal storage and letting two live camera feeds run smoothly inside just ~106 MB of memory.",
      "Tuned kiosk display flags (zero animation lag, always-awake on wall power) for crisp 24/7 doorway and living-room monitoring.",
      "Locked down the home router firewall (UPnP off, zero open ports, reserved local IPs) so camera feeds never touch external cloud servers."
    ],
    engineeringWins: [
      "Tracked down legacy hardware H.264 video decoder crashes via system logs and deployed custom ARMv7 playback engines."
    ],
    nextMilestone: ""
  },
  {
    id: "P-13",
    title: "2000 Suzuki Mehran Custom Sound System & Clean-Power Build",
    category: "Audio & Automotive",
    status: "COMPLETED",
    featured: true,
    timeline: "Jul – Dec 2026",
    media: {
      type: "image",
      src: "assets/previews/audio-electronics.jpg",
      alt: "Custom 12V amplifier heatsink, heavy copper wiring, and speaker driver"
    },
    summary:
      "A custom multi-speaker audio and 12V electrical upgrade in a classic 2000 carburetor Suzuki Mehran—complete with fabricated under-seat metal enclosures and zero engine whine.",
    stack: ["12V Car Audio", "Custom Metal Enclosures", "LC Power Filtering", "Star-Ground Wiring"],
    highlights: [
      "Paired front 4-ohm drivers with custom-built 8-ohm under-seat metal speaker boxes to get punchy cabin acoustics without sacrificing legroom.",
      "Eliminated classic carburetor/alternator whine using inline LC power-line filters, dedicated relay & fuse protection, and star-ground wiring."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-04",
    title: "Multi-Router Wi-Fi 6 Home Network & Zero-Lag Tuning (Grade A+)",
    category: "Networking & Security",
    status: "COMPLETED",
    featured: false,
    timeline: "Nov – Dec 2026",
    summary:
      "Repurposed a spare fiber terminal into a wired Wi-Fi access point and gigabit switch extending a Wi-Fi 6 primary router—eliminating dead zones and scoring a perfect A+ for zero lag under load.",
    stack: ["Wi-Fi 6", "Wired AP Bridging", "QoS Traffic Shaping", "Cloudflare DNS"],
    highlights: [
      "Bridged all four LAN ports on the secondary unit into a seamless single-network roaming setup with non-overlapping 2.4 GHz and 5 GHz radio channels.",
      "Configured smart QoS bandwidth shaping so video calls and streams experience +0 ms added latency even during heavy downloads (Waveform Bufferbloat Grade A+)."
    ],
    engineeringWins: [
      "Solved 5 GHz invisibility on older phones by aligning regional channel bands and WPA2-AES encryption."
    ],
    nextMilestone: ""
  },
  {
    id: "P-05",
    title: "Smart Bulb Camera Security Lockdown & Direct Smart-TV Feed",
    category: "Networking & Security",
    status: "COMPLETED",
    featured: false,
    timeline: "Nov – Dec 2026",
    summary:
      "Audited a Wi-Fi CCTV bulb camera for open ports, quarantined it onto its own isolated guest network, and wired a direct low-latency video stream straight to the living-room TV.",
    stack: ["IoT Quarantine", "Port Audit", "Direct RTSP Stream", "VLC on TV"],
    highlights: [
      "Scanned 11 network ports to verify zero backdoor exposure, turned off router UPnP, and isolated the camera from personal computers and phones.",
      "Replaced the sluggish vendor TV app with a crisp direct RTSP stream in VLC paired with dual SD + cloud backups."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-06",
    title: "System Pulse — 24/7 Home Internet Speed & Stability Watchdog",
    category: "Automation & Software",
    status: "COMPLETED",
    featured: false,
    timeline: "2026",
    summary:
      "A self-hosted Python web dashboard running quietly 24/7 inside an Android TV box to track real-world internet speeds, drops, and line quality.",
    stack: ["Python", "Flask Web App", "Termux Linux", "Android TV Box"],
    highlights: [
      "Turned a low-power TV media box on wired Ethernet into an always-on network black-box recorder—without leaving a laptop running all day."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-07",
    title: "8 GB Windows 11 Rescue & 62 GB Storage Recovery",
    category: "OS & Device Tuning",
    status: "COMPLETED",
    featured: false,
    timeline: "Nov – Dec 2026",
    summary:
      "Breathed new life into an 8 GB RAM laptop—tripling available startup memory and recovering 62.2 GB of SSD space using custom duplicate-hunting scripts.",
    stack: ["PowerShell Automation", "SHA-256 Duplicate Finder", "Windows 11 Tuning"],
    highlights: [
      "Wrote SHA-256 file-matching and deep-cache cleanup scripts that jumped free SSD space from 41.5 GB to 103.68 GB while keeping active dev environments and databases untouched.",
      "Cleared 19 built-in bloatware apps and 13 background OEM telemetry services, tripling free RAM after boot."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-08",
    title: "Galaxy S8 Rescue: Debloat & Cracked-Screen Touch Calibration",
    category: "OS & Device Tuning",
    status: "COMPLETED",
    featured: false,
    timeline: "Dec 2026",
    summary:
      "Revived a retired Samsung Galaxy S8 with a cracked screen and worn power button—stripping 59 heavy system packages and recalibrating digitizer sensitivity over USB.",
    stack: ["Android ADB", "Touch Digitizer Tuning", "Hardware Diagnostics"],
    highlights: [
      "Boosted touch-layer sensitivity and disabled palm-rejection lockouts so the cracked glass responds cleanly, mapped instant fingerprint wake, and fixed a camera provider crash."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-09",
    title: "Family Smartphone Fleet Cleanup & Ad-Free DNS Shield",
    category: "OS & Device Tuning",
    status: "COMPLETED",
    featured: false,
    timeline: "Dec 2026",
    summary:
      "Wireless over-the-air cleanup across family Android phones—removing 80+ ad/bloat packages, silencing browser notification spam, and enabling encrypted ad-blocking DNS.",
    stack: ["Wireless ADB", "Encrypted Private DNS", "AOT App Compilation"],
    highlights: [
      "Stripped 59 bloatware and factory-test apps off a budget 2.8 GB RAM phone, locked down spam notifications across 22 apps while keeping WhatsApp and calls untouched, freed 6 GB of cache, and compiled apps ahead-of-time for noticeably snappier launches."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-10",
    title: "Smart TV Instant-Boot Display Conversion & Media Box Tuning",
    category: "OS & Device Tuning",
    status: "COMPLETED",
    featured: false,
    timeline: "Aug – Nov 2026",
    summary:
      "Bypassed a sluggish 512 MB Linux Smart TV OS by reconfiguring the panel into an instant-on HDMI monitor driven by a tuned external Android media box.",
    stack: ["Embedded Linux TV", "HDMI-CEC", "Media Playback Tuning"],
    highlights: [
      "Eliminated smart-launcher lag and background Wi-Fi freezes on the TV while optimizing wired Ethernet and stream buffering on the companion Android box."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-11",
    title: "Galaxy A53 5G Teardown & Motherboard Short-Circuit Detective Work",
    category: "IoT & Hardware",
    status: "COMPLETED",
    featured: false,
    timeline: "Dec 2026",
    summary:
      "Opened up a dead-screen Samsung Galaxy A53 at home and isolated internal flex ribbons one by one—proving the expensive OLED screen was completely fine.",
    stack: ["Phone Teardown", "Flex-Ribbon Isolation", "Board Diagnostics"],
    highlights: [
      "Traced the no-display fault past the battery, charging sub-board, and display panel down to a main power-rail short under a specific motherboard shield—saving the cost of a needless screen replacement."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-14",
    title: "Home 12V Bench-Powered 2.1 Subwoofer & MOSFET Amplifier Rigs",
    category: "Audio & Automotive",
    status: "COMPLETED",
    featured: false,
    timeline: "Dec 2026",
    summary:
      "Converted compact Class-D boards and a 4-channel automotive MOSFET amplifier to drive punchy 2.1 home speaker setups off regulated 12V bench power supplies.",
    stack: ["Class-D & MOSFET Amps", "12V Switching PSU", "Active LPF / HPF Crossovers"],
    highlights: [
      "Wired heavy-gauge 10–12 AWG power feeds, remote turn-on bridging, and active low-pass subwoofer (80–120 Hz) / high-pass satellite (150–200 Hz) crossovers for clean room-filling sound."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-15",
    title: "10+ Websites & Online Storefronts Built From Scratch",
    category: "Web & Creative",
    status: "COMPLETED",
    featured: false,
    timeline: "2021 – 2026",
    summary:
      "Over ten custom websites and e-commerce storefronts built over five years—spanning retail shops, corporate tech sites, non-profits, and automated image pipelines.",
    stack: ["WordPress & WooCommerce", "HTML5 / CSS3 / JS", "Node.js Image Pipelines"],
    highlights: [
      "Designed responsive storefronts (including the VibeFamilyStore e-commerce build), NGO portals with custom media galleries, and Node.js scripts that optimize hundreds of web images in seconds."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-16",
    title: "One-Click Monthly Reporting & Zero-Downtime Office Systems",
    category: "Automation & Software",
    status: "COMPLETED",
    featured: false,
    timeline: "2021 – 2025",
    summary:
      "Workplace scripts and VPN networks that turned hours of manual monthly spreadsheet crunching and late-night server maintenance into automatic background jobs.",
    stack: ["Google Apps Script", "WireGuard VPN", "PowerShell Automation"],
    highlights: [
      "Built an automated Google Sheets compiler that assembled monthly sales reports in seconds, alongside encrypted WireGuard VPN tunnels and self-healing off-hours server scripts."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },

  // ==========================================================================
  // 2. IN THE LAB / UNDER PROCESS (8)
  // ==========================================================================
  {
    id: "P-12",
    title: "DIY Smartwatch + Canon 50mm Lens Optical Wall Projector",
    category: "IoT & Hardware",
    status: "UNDER PROCESS",
    featured: true,
    timeline: "Nov – Dec 2026",
    media: {
      type: "image",
      src: "assets/previews/optical-projector.jpg",
      alt: "Glowing circular smartwatch display behind condenser lenses and a 50mm camera lens"
    },
    summary:
      "Turning an unused round AMOLED smartwatch, salvaged moon-lamp condenser lenses, and a Canon 50mm f/1.8 DSLR lens into a custom ambient night-sky wall projector.",
    stack: ["Fossil Wear OS Watch", "Canon 50mm f/1.8", "Condenser Optics", "Wireless ADB"],
    highlights: [
      "Set up pure-black (#000000) high-contrast watch visuals over Wireless ADB while keeping the watch awake on its magnetic charger.",
      "Mapped optical focal distances and heat airflow without making a single permanent scratch on the Canon camera lens."
    ],
    engineeringWins: [],
    nextMilestone: "Build the matte-black cylindrical lens tube to lock focus permanently."
  },
  {
    id: "P-27",
    title: "Pepper's Ghost 45° Acrylic Floating Hologram Desk Totem",
    category: "IoT & Hardware",
    status: "UNDER PROCESS",
    featured: true,
    timeline: "Nov – Dec 2026",
    media: {
      type: "image",
      src: "assets/previews/peppers-ghost.jpg",
      alt: "45-degree clear acrylic hood projecting a floating cyan hologram on a dark desk"
    },
    summary:
      "Using the classic 19th-century Pepper's Ghost stage-illusion trick—a 45-degree clear acrylic pane over a pure-black OLED screen—to float glowing visuals in mid-air on my desk.",
    stack: ["45° Optical Acrylic", "OLED Pure-Black UI", "ESP32 Reactive Glow"],
    highlights: [
      "Designed the 45-degree reflection geometry so pitch-black OLED pixels disappear completely, leaving only the suspended image visible."
    ],
    engineeringWins: [],
    nextMilestone: "Cut the 45° acrylic hood inside a matte-black light-baffle box and sync ESP32 accents."
  },
  {
    id: "P-17",
    title: "Real-Camera Optics JSON Frameworks for Generative Art",
    category: "Web & Creative",
    status: "UNDER PROCESS",
    featured: false,
    timeline: "2014 – Present",
    summary:
      "Translating 13 years of real DSLR & mirrorless camera instincts—focal lengths, key-to-fill lighting ratios, and film grain—into structured JSON blueprints for AI visual art.",
    stack: ["Cinematography Optics", "JSON Visual Schemas", "Premiere & Lightroom"],
    highlights: [
      "Crafted repeatable visual blueprints for moody neo-noir street scenes, vintage 1980s studio portraits, and deep-sky astrophotography."
    ],
    engineeringWins: [],
    nextMilestone: "Curate a side-by-side visual gallery of real lens shots and structured generative frames."
  },
  {
    id: "P-18",
    title: "Personal Brand & Digital Showcase Packaging",
    category: "Web & Creative",
    status: "UNDER PROCESS",
    featured: false,
    timeline: "Dec 2026",
    summary:
      "Organizing a decade of scattered web builds, hardware experiments, photography, and automation projects into a cohesive digital identity and visual archive.",
    stack: ["Visual Identity", "Interactive Web Design", "Case-Study Storytelling"],
    highlights: [
      "Consolidated 30+ engineering logs, creative works, and custom cover visuals into an interactive personal showroom."
    ],
    engineeringWins: [],
    nextMilestone: "Add dedicated high-resolution photography lightboxes and short hardware video loops."
  },
  {
    id: "P-23",
    title: "Pocket Linux Home Server Inside a Repurposed Galaxy S8",
    category: "IoT & Hardware",
    status: "UNDER PROCESS",
    featured: false,
    timeline: "Dec 2026",
    summary:
      "Turning the freshly debloated Snapdragon 835 Galaxy S8 (50 GB free storage, built-in battery backup) into a silent, always-on pocket Linux & MQTT smart-room hub.",
    stack: ["Termux Linux", "Mosquitto MQTT", "OpenSSH", "ESP32 Sensor Mesh"],
    highlights: [
      "Phone stripped down to core essentials with battery health audited and MQTT smart-room messaging architecture mapped."
    ],
    engineeringWins: [],
    nextMilestone: "Install Termux, configure OpenSSH & Mosquitto MQTT broker, and link ESP32 nodes."
  },
  {
    id: "P-24",
    title: "Router USB External SSD Home Media & Streaming Vault",
    category: "Networking & Security",
    status: "UNDER PROCESS",
    featured: false,
    timeline: "Dec 2026",
    summary:
      "Plugging an external SSD into the secondary router's USB port so movies, music, and backups stream straight to TVs and laptops across the house.",
    stack: ["Router USB Host", "External SSD", "DLNA TV Streaming", "Local FTP"],
    highlights: [
      "Verified built-in DLNA media-server and local FTP capabilities on the bridged home access point."
    ],
    engineeringWins: [],
    nextMilestone: "Attach external SSD, test USB power draw, and map Smart TV media folders."
  },
  {
    id: "P-25",
    title: "Cross-Platform Vertical Video Publishing Bridge",
    category: "Automation & Software",
    status: "UNDER PROCESS",
    featured: false,
    timeline: "Dec 2026",
    summary:
      "An automated cloud bridge that takes freshly rendered vertical short-form videos and syndicates them across social video feeds automatically.",
    stack: ["Python", "Meta Graph API", "Cloud Media Staging"],
    highlights: [
      "Mapped the automated media-container staging and caption-formatting workflow."
    ],
    engineeringWins: [],
    nextMilestone: "Connect developer token and attach the publishing hook to the daily render pipeline."
  },
  {
    id: "P-29",
    title: "ESP32-S3 Bluetooth LE & Wi-Fi Airwaves Visualizer",
    category: "IoT & Hardware",
    status: "UNDER PROCESS",
    featured: false,
    timeline: "Nov – Dec 2026",
    summary:
      "Pocket wireless radar on an ESP32-S3 that scans nearby Bluetooth 5 LE beacons and visualizes 2.4 GHz Wi-Fi channel crowding in real time.",
    stack: ["ESP32-S3", "Bluetooth 5 LE", "2.4 GHz RF Promiscuous Mode"],
    highlights: [
      "Configured dual-radio BLE advertisement discovery and Wi-Fi signal-strength packet inspection."
    ],
    engineeringWins: [],
    nextMilestone: "Flash dedicated scanner sketch to a spare ESP32-S3 with a live local web gauge."
  },

  // ==========================================================================
  // 3. R&D IDEAS & BRAINSTORMING (7)
  // ==========================================================================
  {
    id: "P-19",
    title: "500-Photo Archive Curator & Daily Telegram Drop Bot",
    category: "Automation & Software",
    status: "BRAINSTORMING",
    featured: false,
    timeline: "Portfolio Audited",
    summary:
      "A personal bot that picks one unposted gem each morning from 500+ original DSLR shots, writes a story caption with vision AI, and pings it to my phone ready to share.",
    stack: ["Python", "Vision AI", "Telegram Bot"],
    highlights: [
      "Audited 300+ published photos across Flickr and Pixoto and designed a hybrid Telegram workflow that preserves native trending music."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-20",
    title: "Camera-Free Room Presence Sensing Using Wi-Fi Waves",
    category: "IoT & Hardware",
    status: "BRAINSTORMING",
    featured: false,
    timeline: "Architecture Mapped",
    summary:
      "Detecting room occupancy and falls purely from how human movement bends Wi-Fi radio waves (ESP32 CSI)—trained temporarily with pose-estimation AI so no camera is needed afterward.",
    stack: ["ESP32-S3 Wi-Fi CSI", "YOLOv8 Pose Teacher", "TinyML"],
    highlights: [
      "Verified ESP32-S3 8 MB PSRAM support and designed a clean dual-router radio capture setup."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-21",
    title: "10×5 Retro Pixel-Art LED Desk Matrix",
    category: "IoT & Hardware",
    status: "BRAINSTORMING",
    featured: false,
    timeline: "Concept",
    summary:
      "Arranging 50 addressable RGB LEDs into a 10×5 desktop pixel grid for retro animations, clock digits, and live weather icons.",
    stack: ["ESP32", "WLED 2D Matrix", "50x RGB Pixels"],
    highlights: [
      "Mapped serpentine wiring layout and WLED 2D matrix effects."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-22",
    title: "Inline USB MOSFET Breathing-Light Dimmer for Moon Lamp",
    category: "IoT & Hardware",
    status: "BRAINSTORMING",
    featured: false,
    timeline: "Circuit Mapped",
    summary:
      "A tiny plug-in USB adapter circuit using a logic-level MOSFET so the ESP32 can smoothly dim and pulse a standard 5V USB moon projection lamp without opening the lamp.",
    stack: ["N-Channel MOSFET", "ESP32 PWM", "Inline USB Adapter"],
    highlights: [
      "Designed a non-destructive low-side MOSFET dimmer stage (AO3400 / IRLZ44N)."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-26",
    title: "Jarvis-Style Desktop Voice Companion on 4 GB VRAM",
    category: "Automation & Software",
    status: "BRAINSTORMING",
    featured: false,
    timeline: "Feasibility Tested",
    summary:
      "Experimenting with compact local AI models and voice assistants running directly on a modest 4 GB VRAM laptop GPU versus fast cloud routing.",
    stack: ["Quantized Local AI", "Voice Interface", "GTX 1050 Ti"],
    highlights: [
      "Benchmarked local memory ceilings against hybrid cloud-assisted voice workflows."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-28",
    title: "3D-Animated Storyboard Digital Event Invitations",
    category: "Web & Creative",
    status: "BRAINSTORMING",
    featured: false,
    timeline: "Scene Prototype",
    summary:
      "Multi-scene vertical 3D animated short invitations crafted with character-consistent generative video storyboards.",
    stack: ["3D Video Storyboarding", "9:16 Motion Prompts"],
    highlights: [
      "Scripted a 4-scene family birthday invitation storyboard and rendered the opening 3D scene."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-30",
    title: "Spare Android Tablet → Custom Car Dash Navigation Deck",
    category: "Audio & Automotive",
    status: "BRAINSTORMING",
    featured: false,
    timeline: "Concept",
    summary:
      "Upcycling an older Android tablet into a clean dash-mounted car navigation & music screen that wakes with the ignition key and feeds the car stereo.",
    stack: ["Android Auto Headunit", "Ignition Power Trigger", "Car Stereo Line-In"],
    highlights: [
      "Explored Headunit Reloaded tethering, automatic charge-wake behavior, and clean audio routing."
    ],
    engineeringWins: [],
    nextMilestone: ""
  }
];
