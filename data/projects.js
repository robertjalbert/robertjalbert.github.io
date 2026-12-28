// ============================================================================
// ROBERT ALBERT — PERSONAL SHOWROOM & BRAG VAULT DATA
// Press Ctrl + Shift + A (or Cmd + Shift + A) anywhere on the site to open
// the hidden Author Content Studio.
// ============================================================================

window.SITE_CONFIG = {
  name: "Robert Albert",
  location: "Rawalpindi & Islamabad",
  vibe: "100% Self-Built • Code, Circuits, Lenses & Verse",
  heroHeadline:
    "Most people buy the gadget, stream the show & hang someone else’s art. I wire the circuits, write the code, shoot the frame & pen the verse.",
  heroSubheadline:
    "Welcome to my personal showroom — 30+ custom hardware rigs, 24/7 self-running cloud studios, 25x internationally awarded photographs, music videos, and original poetry. Built from scratch with code, coffee, and relentless curiosity.",
  links: {
    flickr: "https://www.flickr.com/photos/robertalbert/",
    pixoto: "https://www.pixoto.com/r0bb133"
  },
  flexHighlights: [
    {
      icon: "⚡",
      title: "Built a 5-Channel Studio That Runs While I Sleep",
      text: "My cloud code picks topics, writes scripts, voices them in English & Urdu, edits video, and has published 100+ episodes hands-free."
    },
    {
      icon: "💡",
      title: "Doorway LEDs Synced to My Camera's AI Alerts",
      text: "Moved my 450-LED strip to the door and synced it with an ESP32 chip so it lights up Blue for family, Red for cats, and Green for visitors."
    },
    {
      icon: "🏆",
      title: "Built a 4-Node Edge-AI NVR + BLE LED Alert Ecosystem",
      text: "Retired Galaxy S8 NVR + local GPU Moondream2 AI + 5 TB cloud tiering + an ESP32 lighting my doorway Blue for family and Red for cat intrusions."
    },
    {
      icon: "📸",
      title: "Shoots the Sunset — Then Writes the Poetry Over It",
      text: "25 international photography awards, official music video cinematography, and original Urdu & English verse layered over my own shots."
    }
  ]
};

window.PROJECTS = [
  // ==========================================================================
  // 1. COMPLETED BUILDS (16)
  // ==========================================================================
  {
    id: "P-33",
    title: "Home NVR TV — Living-Room TV Split-Screen & Motion Pop-Up App",
    category: "Automation & Software",
    status: "COMPLETED",
    featured: true,
    timeline: "Dec 28, 2026",
    relatedIds: ["P-31", "P-32"],
    media: {
      type: "image",
      src: "assets/previews/app-tv-pip.jpg",
      alt: "Living-room TV app popping up a live doorway camera corner alert over a movie"
    },
    summary:
      "Built a dedicated Android TV app for my living-room television—displaying both home cameras edge-to-edge, steering camera angles with the TV remote, and popping up a live corner alert right over YouTube or Netflix when motion happens outside.",
    stack: ["Kotlin & Android TV", "Media3 ExoPlayer", "Floating Corner PiP", "Sub-Second Motion Alerts", "Software AVC Decoder"],
    highlights: [
      "Full TV Remote & D-Pad Navigation: Monochrome edge-to-edge split view where arrow keys select cameras, OK expands fullscreen, and holding directional keys pans/tilts the camera with a 1.3-second safety watchdog.",
      "True Floating Corner PiP Over YouTube & Netflix: Pops up a compact 38% top-right live camera window directly over streaming apps with an 18-second auto-dismiss countdown (OK expands fullscreen, Back dismisses).",
      "Sub-Second Motion Alerts & Burn-In Protection: Powered by 24/7 lightweight motion pipes, long-poll alert wakeup, a 6-second auto-hiding HUD, and automatic stream pausing when the app is backgrounded."
    ],
    engineeringWins: [
      "Bypassed a hardware SurfaceView scanline glitch and a wedged Allwinner chip video decoder by switching to texture_view and forcing Google's built-in software AVC decoder.",
      "Built a custom WindowManager corner PiP overlay after discovering the Android 10 box disabled system PiP, and added a 16ms local AI shim to eliminate 60-second alert delays."
    ],
    nextMilestone: ""
  },
  {
    id: "P-32",
    title: "4-App Custom Native Android Suite (NVR, Lamp, AI Tagger & KitKat Display)",
    category: "Automation & Software",
    status: "COMPLETED",
    featured: true,
    timeline: "Dec 27, 2026",
    relatedIds: ["P-31", "P-02"],
    media: {
      type: "image",
      src: "assets/previews/android-suite-icons.jpg",
      alt: "4 custom native Android app icons: Home NVR, Lamp & Strip, NVR AI Tagger, and NVR Display"
    },
    summary:
      "Built four dedicated native Android apps from scratch—a full phone command center for my security cameras, a smart lamp & doorway LED controller, an AI clip-labeling app, and an edge-to-edge monitor app for a 10-year-old tablet.",
    stack: ["Kotlin & Android SDK", "Go tsnet + gomobile (.aar)", "Media3 ExoPlayer", "H.264 + AAC Audio", "KitKat (API 19) Support"],
    highlights: [
      "Home NVR v2.0: Clean #000000/#FFFFFF monochrome app using Media3 ExoPlayer for live H.264 video + AAC audio, edge-to-edge split-screen landscape viewing, and fullscreen swipe-PTZ with auto-hiding controls.",
      "Lamp & Strip Companion: Dedicated mobile controller for the ESP32-S3 desk lamp and doorway LED strip with an Android Quick Settings Tile (Lights On/Off), HSV color wheel, and Mic-Reactive audio lighting mode over home Wi-Fi and encrypted remote VPN.",
      "NVR AI Tagger: Custom annotation app built to label 1,100+ snapshots and 850+ motion clips, featuring a Date Filter picker to jump straight to high-activity days for local AI training.",
      "Built-In Embedded Tailscale (Go tsnet + gomobile): Compiled a custom 14.4 MB Go-to-Android bridge (.aar) directly into Home NVR and Lamp & Strip—auto-switching between direct home Wi-Fi and an encrypted 4G+ loopback proxy with zero standalone VPN app required.",
      "Legacy KitKat Display App: Compiled with minSdk 19 compatibility so an old Android 4.4.2 tablet runs as a dedicated common-area camera monitor."
    ],
    engineeringWins: [
      "Solved Android 11+ SELinux netlink blocks inside Go's tsnet runtime by registering a custom non-loopback network interface getter and switching to s.Up(ctx) with panic recovery.",
      "Split the mobile APK streaming backend onto a dedicated laptop server with go2rtc so the phone NVR never crashes or drops frames.",
      "Shipped one cohesive native Android ecosystem spanning 10-year-old KitKat hardware up to modern flagship phones."
    ],
    nextMilestone: ""
  },
  {
    id: "P-31",
    title: "Repurposed Old Devices Turned Into a Smart Home Surveillance System",
    category: "IoT & Hardware",
    status: "COMPLETED",
    isCrownJewel: true,
    featured: true,
    timeline: "Dec 2026 — Running 24/7",
    relatedIds: ["P-32", "P-33", "P-02"],
    media: {
      type: "image",
      src: "assets/previews/home-nvr-s8.jpg",
      alt: "Home NVR dark web dashboard streaming Living Room and Doorway feeds"
    },
    summary:
      "I turned an old 2017 Galaxy S8 and spare home hardware into a 24/7 smart home security system with zero monthly subscriptions—streaming instant live video, backing up to 5 TB cloud storage, and flashing doorway lights when someone walks up.",
    stack: [
      "Galaxy S8 NVR (Termux)",
      "go2rtc WebRTC + FFmpeg 9.1",
      "Python 3.14 REST & Byte-Range",
      "Ollama Moondream2 GPU + Gemini",
      "ESP32-S3 + BLE ELK-BLEDOM",
      "ONVIF Swipe-PTZ & Anti-Glare",
      "rclone 5 TB Drive Tiering",
      "Tailscale 4G & 60s Watchdog"
    ],
    highlights: [
      "1. Pocket NVR Core & Sub-0.5s WebRTC (Galaxy S8 + go2rtc + Python 3.14): Unrooted Snapdragon 835 handset (3.3 GB RAM, 48 GB storage) remuxing dual V380 Pro RTSP feeds to strip non-standard empty AAC headers—serving <0.5s WebRTC live video with SD/HD toggles, 9 REST API endpoints, and HTTP 206 Partial Content byte-range streaming for smooth mobile Chrome scrubbing.",
      "2. Dual-Camera 24/7 Recording, 5 TB Cloud Tiering & On-Device Timelapses: Zero-reencode (-c:v copy -an) 5-minute MP4 segments across both cameras with 3-day local S8 retention, 30-minute rclone custom-OAuth sync to 5 TB Google Drive (30-day archive), root-free direct browser cloud playback (rclone serve http), and on-phone FFmpeg 30×–45× timelapses.",
      "3. Touch Swipe-to-PTZ, IR & 4-Second Anti-Glare Auto-Exposure: Full ONVIF WS-Security ContinuousMove/Stop, P1/P2 presets, direct drag/swipe-on-video pan/tilt, IR (AUTO/ON/OFF) control, and a 4-second luminance analyzer (SetImagingSettings) that drops Brightness (35) and boosts Contrast (60) whenever bulbs or doorway LEDs cause washout.",
      "4. Motion Clips & AI Tagging (In-Progress R&D): Captures 5-second motion clips and keyframes; currently building and labeling a local dataset (via MacroDroid + NVR AI Tagger) to train offline person/cat recognition.",
      "5. ESP32-S3 Dual-Mode Lamp + Bluetooth Doorway LED Color Alerts: Custom WIFI_AP_STA firmware preserves the standalone captive-portal RGB lamp (/) while maintaining a self-healing BLE connection to an ELK-BLEDOM doorway LED strip (/strip)—lighting the door for 30s on motion alerts, with Blue (Family), Red (Cat), and Green (Visitor) color rules wired for my in-progress local AI model.",
      "6. 24-Hour Pinch-to-Zoom Timeline, TV Kiosk, 4G Tailscale & 60s Self-Healing Watchdog: Interactive 00:00→24:00 scrubber with 2-finger pinch-to-zoom, 10-min ticks, 1×–10× speed & auto-next-clip; distraction-free ?kiosk=1 TV/MediaPad collage; 100vw×100vh Focus Mode; userspace Tailscale Tap-to-Stream 4G view; and a 60-second watchdog.sh daemon keeping all 6 background services immortal."
    ],
    engineeringWins: [
      "Unified 4 heterogeneous hardware nodes (2017 Android ARM64 phone + 2× ONVIF IP cameras + Windows GPU Ollama node + ESP32-S3 Wi-Fi/BLE bridge) into one seamless, zero-subscription smart-home nervous system.",
      "Solved mobile browser MP4 timeline scrubbing via custom HTTP 206 byte-range serving, bypassed Android's lack of root/TUN/FUSE using userspace Tailscale and rclone HTTP streaming, and reverse-engineered BLE ELK-BLEDOM auto-reconnect for physical doorway color alerts."
    ],
    nextMilestone: ""
  },
  {
    id: "P-02",
    title: "ESP32-S3 Ambient Lamp & Camera-Synced Doorway Alert LED Strip",
    category: "IoT & Hardware",
    status: "COMPLETED",
    featured: true,
    timeline: "Nov – Dec 2026",
    relatedIds: ["P-31", "P-32"],
    media: {
      type: "video",
      src: "assets/previews/door-leds-clip.mp4",
      poster: "assets/previews/esp32-tv-bias.jpg",
      alt: "Doorway LED strip lighting up automatically on camera trigger"
    },
    summary:
      "A custom Wi-Fi & Bluetooth ESP32-S3 lighting controller with its own built-in color-wheel web app, paired with a 5-meter addressable LED strip mounted on the door that automatically reacts to camera motion alerts.",
    stack: ["ESP32-S3", "BLE ELK-BLEDOM", "400W Power Rig", "C++ / PlatformIO", "HTML5 Color Wheel"],
    highlights: [
      "Coded an ESP32-S3 chip to run dual-mode Wi-Fi + Bluetooth—preserving its standalone captive-portal desk lamp web app (/) while controlling a doorway LED strip (/strip).",
      "Mounted the addressable LED strip on the door and linked it to my Home NVR motion alerts so the doorway lights up automatically for 30 seconds—with Blue (Family), Red (Cat), and Green (Visitor) color rules ready as I train my local AI recognition model.",
      "Controlled both from the browser dashboard and the custom Lamp & Strip Android companion app."
    ],
    engineeringWins: [
      "Crushed ESP32 flash bootloops and mobile disconnects with custom 60ms command throttling.",
      "Reverse-engineered Bluetooth ELK-BLEDOM packets with 10-second auto-reconnect and fixed swapped BRG color channels."
    ],
    nextMilestone: ""
  },
  {
    id: "P-01",
    title: "5-Channel Autonomous Cloud Video & Storytelling Studio",
    category: "Automation & Software",
    status: "COMPLETED",
    featured: true,
    timeline: "Running 24/7 in the Cloud",
    media: {
      type: "video",
      src: "assets/previews/5-channels-showcase.mp4",
      poster: "assets/previews/5-channels-poster.jpg",
      alt: "5 AI-Automated Channels — 8,333+ Views, 278 Videos, 24/7 Autopilot"
    },
    summary:
      "An entire 24/7 digital production crew built in Python—researching stories, writing scripts, generating lifelike English & Urdu voiceovers, rendering captions & B-roll, and publishing 278+ episodes automatically (8,333+ views across 5 channels).",
    stack: ["Python", "Cloud Cron", "Neural Voice", "FFmpeg Engine"],
    highlights: [
      "The Fact Ledger (History — 4,120 views, 71 videos): https://www.youtube.com/channel/UCSbuLAj9f57Bz5MjEWP3AbA",
      "Neural Brief (AI News — 2,192 views, 65 videos): https://www.youtube.com/channel/UCyU7EhR7GgUgMKYyyT1gaOQ",
      "E0 to 616 & Beyond (Marvel & DC — 867 views, 69 videos): https://www.youtube.com/channel/UCz2dMXOfN2AWU-cVx1vkkkw",
      "Anjani Tareekh (Urdu History — 1,034 views, 37 videos): https://www.youtube.com/channel/UCS3WkN8BHRBXhE0pbqB7uVQ",
      "AI Urdu Brief (Urdu AI — 120 views, 36 videos): https://www.youtube.com/channel/UC-RPcc4QTAs54Usfd9x0ktA"
    ],
    engineeringWins: [
      "Built multi-tier voice fallbacks and per-video crash shields so a throttled server never stops the daily drop."
    ],
    nextMilestone: ""
  },
  {
    id: "P-03",
    title: "Upcycled Vintage Tablet → 24/7 Dual-Camera Security Command Screen",
    category: "Networking & Security",
    status: "COMPLETED",
    featured: true,
    timeline: "Dec 2026",
    media: {
      type: "image",
      src: "assets/previews/security-monitor.jpg",
      alt: "Compact desk tablet streaming dual live security cameras"
    },
    summary:
      "Took a forgotten 10-year-old Android 4.4 tablet with barely 1 GB of RAM, gutted 71 system bloat packages, and turned it into a rock-solid 24/7 split-screen live security monitor.",
    stack: ["Vintage Tablet Mod", "Local RTSP", "ADB Gutting", "Zero-Cloud LAN"],
    highlights: [
      "Freed 97% of internal storage without even rooting the tablet—running two simultaneous live camera streams inside a tiny 106 MB RAM footprint.",
      "Locked down the home router firewall so camera streams stay 100% inside the house walls with zero cloud snooping."
    ],
    engineeringWins: [
      "Tracked down a legacy chip H.264 video decoder bug through raw system logs and sideloaded custom ARMv7 playback engines."
    ],
    nextMilestone: ""
  },
  {
    id: "P-13",
    title: "2000 Suzuki Mehran Custom Sound System & Zero-Whine Power Rig",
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
      "Hand-built a multi-speaker sound system and clean 12V electrical loom in a classic 2000 carburetor Suzuki Mehran—with custom under-seat metal enclosures and dead-silent noise floors.",
    stack: ["12V Automotive Audio", "Custom Metal Boxes", "LC Noise Filter", "Star Grounding"],
    highlights: [
      "Matched front 4-ohm drivers with custom-fabricated 8-ohm under-seat metal speaker boxes for surprisingly deep cabin punch.",
      "Wiped out classic carburetor/alternator whine using inline LC power filters, relay protection, and true star-ground wiring."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-04",
    title: "Dual-Router Wi-Fi 6 Home Network With +0 ms Lag (Grade A+)",
    category: "Networking & Security",
    status: "COMPLETED",
    featured: false,
    timeline: "Nov – Dec 2026",
    summary:
      "Turned a spare fiber terminal into a hardwired Wi-Fi access point & gigabit switch extending a Wi-Fi 6 router—killing every dead zone and scoring a perfect A+ (+0 ms lag under full load).",
    stack: ["Wi-Fi 6", "Layer-2 AP Bridge", "QoS Shaping", "Grade A+ Latency"],
    highlights: [
      "Bridged all four LAN ports into one seamless home network, separated 5 GHz radio channels across floors, and shaped traffic so heavy downloads never cause a single millisecond of lag."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-05",
    title: "Smart Bulb Camera Quarantine & Direct Living-Room TV Stream",
    category: "Networking & Security",
    status: "COMPLETED",
    featured: false,
    timeline: "Nov – Dec 2026",
    summary:
      "Port-scanned an off-the-shelf Wi-Fi bulb camera, locked it inside an isolated guest network, and piped its live video feed straight into VLC on the Smart TV.",
    stack: ["IoT Quarantine", "Port Scan", "Direct RTSP", "Smart TV VLC"],
    highlights: [
      "Verified 11 TCP ports closed, killed router UPnP exposure, and ditched the buggy vendor TV app for an instant local RTSP stream."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-06",
    title: "System Pulse — 24/7 Internet Speed Black-Box Inside a TV Box",
    category: "Automation & Software",
    status: "COMPLETED",
    featured: false,
    timeline: "2026",
    summary:
      "Turned an Android TV box sitting by the television into an always-on Linux server running a custom Python web dashboard that catches every ISP speed dip.",
    stack: ["Python & Flask", "Termux Linux", "Android TV Box"],
    highlights: [
      "Logs real-world bandwidth, latency spikes, and dropouts 24/7 over wired Ethernet using a fraction of the electricity of a PC."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-07",
    title: "8 GB Laptop Turbocharge & 62.2 GB SSD Space Heist",
    category: "OS & Device Tuning",
    status: "COMPLETED",
    featured: false,
    timeline: "Nov – Dec 2026",
    summary:
      "Squeezed workstation speed out of an 8 GB RAM Windows 11 laptop—tripling free startup memory and clawing back 62.2 GB of SSD storage with custom SHA-256 scripts.",
    stack: ["PowerShell", "SHA-256 Deduplication", "OS Surgery"],
    highlights: [
      "Jumped free C: drive space from 41.5 GB to 103.68 GB and stripped 19 bloatware apps + 13 background OEM daemons without breaking a single dev tool or database."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-08",
    title: "Galaxy S8 Resurrection: 59-App Gutting & Cracked-Glass Touch Tune",
    category: "OS & Device Tuning",
    status: "COMPLETED",
    featured: false,
    timeline: "Dec 2026",
    summary:
      "Brought a battered Galaxy S8 with cracked glass and a tired power button back to silky daily speed via deep USB system tuning.",
    stack: ["Android ADB", "Digitizer Calibration", "59 Packages Stripped"],
    highlights: [
      "Boosted raw touch-digitizer sensitivity to glide past screen cracks, mapped instant rear-fingerprint wake, and cured a hidden camera crash."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-09",
    title: "Family Phone Over-The-Air Detox & System-Wide Ad Shield",
    category: "OS & Device Tuning",
    status: "COMPLETED",
    featured: false,
    timeline: "Dec 2026",
    summary:
      "Cleaned up family smartphones wirelessly across the room—wiping 80+ ad/bloat packages, killing spam notifications, and locking in encrypted ad-blocking DNS.",
    stack: ["Wireless ADB", "Encrypted AdGuard DNS", "AOT Speed Compile"],
    highlights: [
      "Turned a sluggish 2.8 GB RAM phone snappy again by silencing 22 spammy apps, freeing 6 GB of cache, and compiling apps ahead-of-time."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-10",
    title: "Dumb-Panel Smart TV Conversion & Media Box Overdrive",
    category: "OS & Device Tuning",
    status: "COMPLETED",
    featured: false,
    timeline: "Aug – Nov 2026",
    summary:
      "Stopped fighting a laggy 512 MB Linux Smart TV menu by turning the screen into an instant-boot pure HDMI monitor powered by a tuned external media box.",
    stack: ["Linux TV Bypass", "HDMI-CEC", "Stream Tuning"],
    highlights: [
      "Zero smart-menu lag on startup, instant HDMI handoff, and smooth network playback."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-11",
    title: "Dead-Screen Galaxy A53 Teardown & Board-Short Detective Work",
    category: "IoT & Hardware",
    status: "COMPLETED",
    featured: false,
    timeline: "Dec 2026",
    summary:
      "Opened up a vibrating, black-screen 5G phone at my desk and isolated internal flex cables one by one—proving the expensive OLED panel was 100% alive.",
    stack: ["Home Teardown", "Flex Isolation", "Motherboard Short Hunt"],
    highlights: [
      "Narrowed the fault past the battery, sub-board, and screen straight to a main power-rail short under a single EMI shield—dodging a costly unnecessary screen swap."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-14",
    title: "Car MOSFET Amplifier Converted Into a 12V Home 2.1 Boom Rig",
    category: "Audio & Automotive",
    status: "COMPLETED",
    featured: false,
    timeline: "Dec 2026",
    summary:
      "Tamed Class-D boards and a 4-channel car MOSFET amplifier on 12V bench power supplies to drive a custom 2.1 home subwoofer and satellite speaker setup.",
    stack: ["4-Ch MOSFET Amp", "12V High-Amp SMPS", "Active Crossovers"],
    highlights: [
      "Wired heavy 10–12 AWG copper feeds, remote turn-on bridging, and dialed 80–120 Hz sub LPF / 150–200 Hz satellite HPF crossovers."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-15",
    title: "10+ Full Websites & Online Storefronts Built Over 5 Years",
    category: "Web & Creative",
    status: "COMPLETED",
    featured: false,
    timeline: "2021 – 2026",
    summary:
      "More than ten complete websites, e-commerce shops, NGO portals, and Node.js image-crunching engines designed and shipped from scratch.",
    stack: ["Web Architecture", "E-Commerce", "Node.js Image Engine"],
    highlights: [
      "Ranges from full retail storefronts (VibeFamilyStore) and custom JS galleries to batch scripts that optimize hundreds of high-res photos in seconds."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-16",
    title: "3-Second Monthly Report Bot & Private Encrypted VPN Mesh",
    category: "Automation & Software",
    status: "COMPLETED",
    featured: false,
    timeline: "2021 – 2025",
    summary:
      "Because life is too short for manual copy-pasting or 2 AM server babysitting—I wrote scripts that crunched monthly reports in seconds and ran zero-downtime WireGuard VPNs.",
    stack: ["Google Apps Script", "WireGuard VPN", "Self-Healing Scripts"],
    highlights: [
      "Replaced hours of spreadsheet compilation with one automated script and automated off-hours server maintenance with zero daytime interruptions."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },

  // ==========================================================================
  // 2. IN THE LAB / UNDER PROCESS (8)
  // ==========================================================================
  {
    id: "P-12",
    title: "DIY Smartwatch + Canon 50mm Prime Lens Wall Projector",
    category: "IoT & Hardware",
    status: "UNDER PROCESS",
    featured: true,
    timeline: "In the Lab",
    media: {
      type: "image",
      src: "assets/previews/optical-projector.jpg",
      alt: "Glowing circular smartwatch display behind condenser lenses and a 50mm camera lens"
    },
    summary:
      "Combining an unused round AMOLED smartwatch, salvaged moon-lamp condenser glass, and my Canon 50mm f/1.8 DSLR lens to project crisp night-sky visuals across a dark room.",
    stack: ["Fossil AMOLED Watch", "Canon 50mm f/1.8", "Condenser Optics"],
    highlights: [
      "Configured pure-black (#000000) kiosk visuals on the watch over Wireless ADB while keeping it awake on its magnetic charger.",
      "Dialed in the focal throw and heat airflow without putting a single scratch on the Canon prime lens."
    ],
    engineeringWins: [],
    nextMilestone: "Finish the matte-black lens barrel enclosure to lock focus permanently."
  },
  {
    id: "P-27",
    title: "Pepper's Ghost 45° Floating Hologram Desk Totem",
    category: "IoT & Hardware",
    status: "UNDER PROCESS",
    featured: true,
    timeline: "In the Lab",
    media: {
      type: "image",
      src: "assets/previews/peppers-ghost.jpg",
      alt: "45-degree clear acrylic hood projecting a floating cyan hologram on a dark desk"
    },
    summary:
      "Bringing a 19th-century theater illusion to my desk—angling clear acrylic at 45° over a pitch-black OLED display so glowing visuals float in thin air.",
    stack: ["45° Optical Acrylic", "OLED Illusion", "ESP32 Reactive Light"],
    highlights: [
      "Mapped the 45-degree reflection geometry so pure-black OLED pixels vanish completely, leaving only the mid-air hologram."
    ],
    engineeringWins: [],
    nextMilestone: "Cut the 45° acrylic hood inside a matte-black light-trap box and sync ESP32 accents."
  },
  {
    id: "P-17",
    title: "DSLR Lens Physics Translated Into Generative Art Blueprints",
    category: "Web & Creative",
    status: "UNDER PROCESS",
    featured: false,
    timeline: "Ongoing Craft",
    summary:
      "Encoding 13 years of real camera instincts—50mm depth of field, key-to-fill lighting ratios, and film grain—into structured JSON blueprints for hyper-consistent visual art.",
    stack: ["Camera Optics", "JSON Art Schemas", "Color Grading"],
    highlights: [
      "Built repeatable lighting & lens schemas for neo-noir rain scenes, vintage 1980s portraits, and deep-sky astrophotography."
    ],
    engineeringWins: [],
    nextMilestone: "Publish a side-by-side exhibition of real DSLR captures and optical JSON renders."
  },
  {
    id: "P-18",
    title: "This Interactive Personal Showroom & Creative Vault",
    category: "Web & Creative",
    status: "UNDER PROCESS",
    featured: false,
    timeline: "Living Project",
    summary:
      "Hand-crafted from scratch with zero bloated frameworks to house a decade of hardware builds, photography, films, and original poetry under one roof.",
    stack: ["Custom HTML/CSS/JS", "Nastaliq Gallery", "Hidden Studio Engine"],
    highlights: [
      "Features live count-up stats, framed bilingual poetry reading rooms, dark/light gallery themes, and a secret keyboard-triggered content studio."
    ],
    engineeringWins: [],
    nextMilestone: "Add dedicated high-res photo lightboxes and looping hardware video clips."
  },
  {
    id: "P-23",
    title: "Pocket Linux & Smart-Room MQTT Server Inside a Galaxy S8",
    category: "IoT & Hardware",
    status: "UNDER PROCESS",
    featured: false,
    timeline: "In the Lab",
    summary:
      "Turning the debloated 8-core Galaxy S8 (50 GB storage + built-in battery backup) into a silent, always-on pocket Linux server talking to ESP32 room sensors.",
    stack: ["Termux Linux", "Mosquitto MQTT", "OpenSSH", "ESP32 Mesh"],
    highlights: [
      "Base phone stripped clean and audited; smart-room MQTT broker architecture ready to deploy."
    ],
    engineeringWins: [],
    nextMilestone: "Load Termux + OpenSSH + Mosquitto MQTT and link ESP32 room nodes."
  },
  {
    id: "P-24",
    title: "Router USB SSD Home Cinema & Media Vault",
    category: "Networking & Security",
    status: "UNDER PROCESS",
    featured: false,
    timeline: "In the Lab",
    summary:
      "Turning the secondary router's hidden USB port and an external SSD into a house-wide DLNA movie streamer and local backup vault.",
    stack: ["Router USB Host", "External SSD", "DLNA TV Stream"],
    highlights: [
      "Unlocked and verified native DLNA media streaming and local FTP server modules in the router firmware."
    ],
    engineeringWins: [],
    nextMilestone: "Plug in formatted SSD, test USB current draw, and map Smart TV folders."
  },
  {
    id: "P-25",
    title: "Hands-Free Multi-Platform Vertical Video Broadcaster",
    category: "Automation & Software",
    status: "UNDER PROCESS",
    featured: false,
    timeline: "In the Lab",
    summary:
      "An automated cloud relay that takes freshly rendered vertical episodes and cross-publishes them to social reels feeds without lifting a finger.",
    stack: ["Python", "Graph API", "Cloud Media Relay"],
    highlights: [
      "Designed automated cloud staging and caption formatting for hands-free syndication."
    ],
    engineeringWins: [],
    nextMilestone: "Hook live API token into the daily cloud render schedule."
  },
  {
    id: "P-29",
    title: "ESP32-S3 Pocket Bluetooth & Wi-Fi Airwaves Radar",
    category: "IoT & Hardware",
    status: "UNDER PROCESS",
    featured: false,
    timeline: "In the Lab",
    summary:
      "Custom ESP32-S3 firmware that sniffs nearby Bluetooth 5 LE beacons and maps 2.4 GHz Wi-Fi channel traffic in real time.",
    stack: ["ESP32-S3", "Bluetooth 5 LE", "RF Promiscuous Mode"],
    highlights: [
      "Mapped dual-radio BLE discovery and Wi-Fi signal-strength packet inspection."
    ],
    engineeringWins: [],
    nextMilestone: "Flash dedicated radar UI onto a secondary ESP32-S3 board."
  },

  // ==========================================================================
  // 3. R&D IDEAS & BRAINSTORMING (7)
  // ==========================================================================
  {
    id: "P-19",
    title: "500-Photo Personal Vault Curator & Morning Telegram Bot",
    category: "Automation & Software",
    status: "BRAINSTORMING",
    featured: false,
    timeline: "R&D Concept",
    summary:
      "A bot that digs through 500+ of my original DSLR shots each morning, picks an unshared gem, writes a story caption with vision AI, and pings it to my phone.",
    stack: ["Python", "Vision AI", "Telegram Bot"],
    highlights: [
      "Audited 300+ Flickr and Pixoto shots and designed a workflow that keeps native trending music intact."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-20",
    title: "Seeing Movement Through Walls With Wi-Fi Radio Waves",
    category: "IoT & Hardware",
    status: "BRAINSTORMING",
    featured: false,
    timeline: "R&D Concept",
    summary:
      "Using ESP32 Wi-Fi Channel State Information (CSI) to sense room presence and falls purely from radio-wave ripples—zero cameras required once trained.",
    stack: ["ESP32-S3 Wi-Fi CSI", "YOLOv8 Pose Teacher", "TinyML"],
    highlights: [
      "Confirmed 8 MB PSRAM hardware support and designed a dual-router clean-channel training rig."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-21",
    title: "10×5 Retro Pixel-Art RGB Desk Matrix",
    category: "IoT & Hardware",
    status: "BRAINSTORMING",
    featured: false,
    timeline: "R&D Concept",
    summary:
      "Wiring 50 addressable RGB LEDs into a 10×5 desktop grid for retro arcade animations, glowing clock digits, and weather icons.",
    stack: ["ESP32", "WLED 2D Matrix", "50x RGB Pixels"],
    highlights: [
      "Mapped serpentine pixel layout and WLED 2D matrix effects."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-22",
    title: "Plug-In USB MOSFET Breathing Dimmer for Moon Lamp",
    category: "IoT & Hardware",
    status: "BRAINSTORMING",
    featured: false,
    timeline: "Circuit Designed",
    summary:
      "A tiny inline USB MOSFET circuit so my ESP32 can smoothly dim and pulse a 5V USB moon projector lamp without cracking open the lamp.",
    stack: ["N-Channel MOSFET", "ESP32 PWM", "Inline USB"],
    highlights: [
      "Designed a non-destructive low-side MOSFET dimmer stage (AO3400 / IRLZ44N)."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-26",
    title: "Jarvis-Style Desktop Voice Companion on a 4 GB GPU",
    category: "Automation & Software",
    status: "BRAINSTORMING",
    featured: false,
    timeline: "Feasibility Tested",
    summary:
      "Pushing compact quantized AI and voice models to run locally on a 4 GB laptop GPU mixed with fast cloud brains.",
    stack: ["Local Quantized AI", "Voice UI", "GTX 1050 Ti"],
    highlights: [
      "Benchmarked local VRAM ceilings versus hybrid cloud voice response times."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-28",
    title: "Pixar-Style 3D Animated Family Event Invitations",
    category: "Web & Creative",
    status: "BRAINSTORMING",
    featured: false,
    timeline: "Scene Prototype",
    summary:
      "Multi-scene vertical 3D animated short films crafted as custom family birthday and event invitations.",
    stack: ["3D Video Storyboards", "9:16 Cinema Prompts"],
    highlights: [
      "Scripted a 4-scene birthday storyboard and rendered the opening 3D animated scene."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-34",
    title: "Invisible Presence — Sensing Movement With Wi-Fi Waves",
    category: "IoT & Hardware",
    status: "BRAINSTORMING",
    featured: false,
    timeline: "R&D Experiment",
    summary:
      "Using an ESP32-S3 and a spare pocket 4G Wi-Fi hotspot to measure how human movement bends wireless signals—and comparing it against camera motion timestamps.",
    stack: ["ESP32-S3 Wi-Fi CSI", "4G Pocket Hotspot", "Presence Fusion"],
    highlights: [
      "Exploring whether Wi-Fi Channel State Information (CSI) can detect movement in camera blind spots or reduce false alerts."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-35",
    title: "Home NVR Windows Desktop App",
    category: "Automation & Software",
    status: "BRAINSTORMING",
    featured: false,
    timeline: "Planned Next",
    summary:
      "A native Windows desktop companion app for my Home NVR so I can monitor both cameras, scrub recordings, and control PTZ straight from my laptop.",
    stack: ["Windows Desktop", "Home NVR API", "Low-Latency Video"],
    highlights: [
      "Next software build after finishing the AI dataset tagging pipeline."
    ],
    engineeringWins: [],
    nextMilestone: ""
  },
  {
    id: "P-30",
    title: "Old Android Tablet → Custom Car Dash Navigation Deck",
    category: "Audio & Automotive",
    status: "BRAINSTORMING",
    featured: false,
    timeline: "R&D Concept",
    summary:
      "Mounting a spare Android tablet into a car dash unit that wakes automatically with the ignition key and pipes music straight into the stereo.",
    stack: ["Android Auto Deck", "Ignition Wake", "Car Stereo Aux"],
    highlights: [
      "Mapped Headunit Reloaded tethering, charge-trigger wake/sleep, and clean stereo routing."
    ],
    engineeringWins: [],
    nextMilestone: ""
  }
];
