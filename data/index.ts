// Single source of truth for all site content — "Player Two, hybrid" (3a).
// Experiences & projects synced from linkedin.com/in/abdulaziz-khader (Dec 2026).

export const site = {
  name: "Abdulaziz Khader",
  role: "ML / Full-stack Engineer",
  tagline:
    "ML engineer who ships the whole stack — from enterprise AIOps agents at BMC down to a 360M-parameter LLM answering questions offline on an Arduino.",
  heroEyebrow: "// PLAYER 2 HAS ENTERED THE CHAT · SAN JOSE, CA",
  location: "San Jose, CA",
  email: "akhader@ucsd.edu",
  resumeUrl: "/Abdulaziz_Software_Engineer.pdf",
  /** Name the browser saves the resume under, rather than the generic "resume.pdf". */
  resumeFilename: "Abdulaziz_Khader_Resume.pdf",
  github: "https://github.com/aokhader",
  linkedin: "https://www.linkedin.com/in/abdulaziz-khader/",
  meta: {
    role: "ML / Full-stack Engineer",
    education: "UC San Diego — B.S. Computer Engineering '26, math minor",
    status: "OPEN TO NEW-GRAD SWE / ML ROLES",
  },
  marquee: "BUILD SOME ★ BREAK SOME MORE ★ REPEAT ★ CLOUD TO ARDUINO ★ SHIP IT ★",
};

export const navLinks = [
  { name: "EXPERIENCE", href: "#experience" },
  { name: "PROJECTS", href: "#projects" },
  { name: "SKILLS", href: "#skills" },
  { name: "OFF HOURS", href: "#offhours" },
  { name: "CONTACT", href: "#contact" },
];

export type Experience = {
  meta: string;
  company: string;
  /** Square mark under public/logos. */
  logo: string;
  title: string;
  desc: string;
  metrics: string[];
};

export const experiences: Experience[] = [
  {
    meta: "AUG 2026 — PRESENT · SANTA CLARA, CA",
    company: "BMC Helix",
    logo: "/logos/bmc.svg",
    title: "Software Engineer",
    desc: "Turned a spreadsheet-and-email mentorship process into Skill Up, a governed app on BMC Helix Innovation Studio. Owned program-cycle completion, mentor and mentee dashboards, admin configuration, and notifications across Java/Spring, Python, and Node/TypeScript services. Rebuilt the survey builder, added a mid-cycle opt-out flow, and cleared the pre-launch security review with role-based access gates.",
    metrics: ["shipped to 500+ employees", "Java/Spring + Python + TypeScript", "unit + E2E tested"],
  },
  {
    meta: "JUN — AUG 2025 · SANTA CLARA, CA",
    company: "BMC Software",
    logo: "/logos/bmc.svg",
    title: "Software Engineering Intern",
    desc: "Built a new AIOps tool on the GenAI team folding customers' ServiceNow data into BMC's product line — LangChain/LangGraph CRUD tooling over ServiceNow's REST API, an ASGI server pushing real-time updates, and a semantic model that dynamically parses data configurations. Refactored 1000+ lines into a reusable tool factory that extends to products like Salesforce.",
    metrics: ["+17% projected revenue", "+100K expected users", "60% faster updates"],
  },
  {
    meta: "AUG — DEC 2024 · REMOTE",
    company: "Ocelot",
    logo: "/logos/ocelot.png",
    title: "AI Studio Fellow",
    desc: "Built a sentiment-conditioned LLM for student mental-health conversations, validated through a 50-sample human evaluation. Optimized a 7B-parameter deployment to run in real time on local hardware, and compressed the training cycle through CUDA optimization across 5,600+ multi-domain samples.",
    metrics: [
      "84% tone accuracy (+30% vs GPT-2)",
      "4.1/5.0 human eval",
      "14 GB → 3.5 GB (4-bit)",
      "training 8 h → 30 min",
    ],
  },
  {
    meta: "JUN — AUG 2026 & SEP 2023 — JUN 2024",
    company: "UC San Diego",
    // Generic icon: UCSD's logo and seal need written authorization (PPM 510-10).
    logo: "/logos/school.svg",
    title: "Instructional Assistant",
    desc: "Built a 1:10-scale self-driving car up from the base chassis with a Raspberry Pi, VESC motor controller, and OAK-D camera, ready to follow lanes once calibrated. Helped 60+ students in CSE 190 and ECE 148 build and debug their own. Earlier, mentored 800+ students in C pointers, dynamic memory allocation, and bitwise operations.",
    metrics: ["1:10-scale lane-following car", "860+ students taught", "100% positive feedback"],
  },
];

/** Everything beyond the headline cards — compact rows that expand when there is a write-up. */
export type AlsoRole = {
  company: string;
  title: string;
  dates: string;
  desc?: string;
  metrics?: string[];
};

export const alsoRoles: AlsoRole[] = [
  {
    company: "Qualcomm Institute",
    title: "Software Engineer Intern",
    dates: "Sep 2025 — Jun 2026",
    desc: "Exploratory VR work on mapping out a 2 × 2 km space.",
  },
  { company: "Triton XR", title: "Events Board Director", dates: "Jan — Jun 2026" },
  { company: "Basta G-SWEP", title: "Google Software Engineer Program", dates: "Oct — Dec 2025" },
  {
    company: "System Energy Efficiency Lab",
    title: "Researcher",
    dates: "Apr — Jun 2025",
    desc: "Benchmarked LLMs from 1B to 7B parameters on a new type of DRAM at UCSD's SEELab.",
  },
  {
    company: "Product Manager Accelerator",
    title: "Software Engineer Intern",
    dates: "Sep — Dec 2024",
    desc: "Built a full-stack web app integrating reinforcement learning with a scalable database to evaluate players' chess games and surface move patterns and historical trends, wiring frontend workflows to Flask REST APIs, LangChain, and Google Gemini.",
    metrics: ["−40% retrieval latency", "Supabase position store"],
  },
  { company: "Headstarter AI", title: "Software Engineering Fellow", dates: "Jul — Aug 2024" },
  {
    company: "Break Through Tech",
    title: "AI & ML Fellow",
    dates: "May — Aug 2024",
    desc: "Implemented machine learning and neural network models across ensemble regression, computer vision for digit classification, and NLP. Built a Deep Averaging Network for sentiment analysis on 2,000+ book reviews with a TF-IDF vectorizer, then benchmarked it against logistic regression and LSTM models using AUC ROC.",
    metrics: ["85% testing accuracy", "2,000+ book reviews"],
  },
  {
    company: "Think Neuro, Inc.",
    title: "Summer Research Intern",
    dates: "May — Aug 2024",
    desc: "Researched how far neurofeedback can enhance physical rehabilitation for patients with weak or no motor function. Extracted 100+ papers from Web of Science and analyzed them in R, producing bibliometric and sentiment graphs, then presented a poster of the findings at the Think Neuro Summer Symposium.",
    metrics: ["100+ papers analyzed in R", "presented to 1000+ people"],
  },
  {
    company: "Triton Robocup",
    title: "Mechatronics Engineer",
    dates: "Oct 2023 — May 2024",
    desc: "Embedded systems development in C on a 32-bit ARM Cortex-M STM32. Programmed and debugged electronic speed controllers for brushless DC motor control, UART with interrupts for Raspberry Pi data, I2C for IMU reads, and CAN bus for motor commands and encoder feedback. Sensor-fused accelerometer and gyroscope data with a Kalman filter to kill drift.",
    metrics: ["STM32 / ARM Cortex-M", "Kalman filter sensor fusion"],
  },
  {
    company: "Tatweer Educational Technologies",
    title: "Intern",
    dates: "Aug — Sep 2023",
    desc: "Worked in the Networking Operations Center of Saudi Arabia's largest education technology company, using SolarWinds on a 100M+ SAR national project to monitor network devices across 20,000 public schools. Also gathered technical requirements for the presales team's design documents, cost sheets, and proposals.",
    metrics: ["20,000 schools", "supported 20M+ SAR in new deals"],
  },
];

export type Project = {
  name: string;
  meta: string;
  desc: string;
  tags: string[];
  /** Screenshot under public/projects — falls back to the tiled name panel when absent. */
  image?: string;
  code?: string;
  /** Overrides the default "CODE ↗" link label (e.g. a PR rather than a repo). */
  codeLabel?: string;
  /** Deployed app, shown as a second link beside the code one. */
  live?: string;
  /** Overrides the default "LIVE SITE ↗" label. */
  liveLabel?: string;
};

export const featuredProjects: Project[] = [
  {
    name: "GameExplorer",
    meta: "MAR 2025 — PRESENT · WEB + iOS + ANDROID",
    desc: "A five-game board-game platform on one account — chess, checkers, reversi, Go, and Liquidate, an original property-trading game. A TypeScript monorepo (pnpm + Turborepo) shares the engines, bots and app logic between a Next.js 16 site on Vercel and an Expo React Native app, while an Express and Socket.IO server on Render runs online play with Redis game state, server-validated moves, both clocks and matchmaking. Supabase backs accounts, ratings and saved games; bots scale from beginner up to a real chess engine, and every puzzle is proved legal, unique and forced when it is written. The iOS and Android build is in TestFlight and Play testing.",
    tags: ["TypeScript", "Next.js", "React Native", "Socket.IO"],
    image: "/projects/game-explorer.png",
    live: "https://game-explorer-site.vercel.app/",
    liveLabel: "PLAY NOW ↗",
    code: "https://github.com/aokhader/GameExplorer",
  },
  {
    name: "RingDown",
    meta: "OCT 2026 · ★ 2ND PLACE · C0MPILED-16",
    desc: "A voice-driven ambulance routing system that cuts hospital offload delays: a paramedic speaks a patient report into a handset, faster-whisper transcribes and spaCy redacts names, addresses and birth dates on the laptop, and only redacted text reaches the decision model, whose confidence bands route each report to act, one clarifying question, or a human hand-off. Hospital choice stays in plain code — capability filter, Mapbox drive time, and expected wait counting ambulances already headed there — before Twilio phones the charge nurse with a spoken heads-up. Across 48 scripted reports it handled 79% alone at 100% accuracy and a 605 ms median. I built the voice path and the medic handset.",
    tags: ["Python", "FastAPI", "Whisper", "Twilio"],
    image: "/projects/ringdown.png",
    // Links to the demo video rather than the repo, which is private.
    code: "https://drive.google.com/file/d/1InQrpE9ljma-7VNy7mG2wxkSuteOlyAm/view",
    codeLabel: "DEMO VIDEO ↗",
  },
  {
    name: "Remem",
    meta: "OCT 2026 · ★ BEST OVERALL PROJECT · DS3 HACK DAY",
    desc: "A wearable visual-memory search engine: a forehead-worn iPhone streams JPEG frames to a laptop, where EmbeddingGemma 2 embeds every frame and every question into one 768-dimensional space, so asking where your keys are returns the newest frame they appear in and how long ago it was seen. Capture through ingest was mine — live frames, ffmpeg MP4 replay, and EXIF-dated camera-roll imports landing in one JPEG-plus-SQLite store behind a bounded queue that drops the oldest frame, never the newest. Every frame is indexed and searched on the laptop: no cloud APIs, no audio recorded.",
    tags: ["Python", "FastAPI", "EmbeddingGemma", "SQLite"],
    image: "/projects/remem.png",
    code: "https://github.com/aokhader/Remem",
  },
  {
    name: "Building Blocks",
    meta: "SEP — NOV 2026 · REAL-TIME COLLABORATIVE CANVAS",
    desc: "A real-time collaborative workspace for system design: React Flow over Liveblocks gives a shared canvas with live cursors, presence and multiplayer editing, and an AI agent turns a plain-English prompt into nodes and edges written straight into the room. Generation runs as a durable Trigger.dev background task so a long agent call survives a reload, Clerk handles auth, and Prisma over Postgres holds projects, collaborators and the Markdown specs the finished graph compiles into. Ships with a starter library of monolith, microservice, event-driven and serverless templates.",
    tags: ["Trigger.dev", "Clerk", "Liveblocks", "Prisma"],
    image: "/projects/building-blocks.png",
    code: "https://github.com/aokhader/BuildingBlocks",
  },
  {
    name: "RoboRanger",
    meta: "APR — MAY 2026 · ★ BEST EDGE AI + BEST ELEVENLABS · DATAHACKS 2026",
    desc: "An edge AI wildlife identification robot on an Arduino Uno Q: a MobileNetV3-Large TFLite classifier (79.5% accuracy across 50 species, calibrated with temperature scaling and TTA) paired with a quantized SmolLM2-360M via llama.cpp for fully offline inference. RAG over sqlite-vec with cosine-similarity thresholding gates hallucinations, and a networked mode streams to an ElevenLabs agent for conversational narration. Won against 100+ teams.",
    tags: ["Python", "C++", "TFLite", "llama.cpp"],
    image: "/projects/roboranger.jpg",
    code: "https://github.com/aokhader/RoboRanger",
  },
  {
    name: "GPS IMU Fusion",
    meta: "MAY — JUN 2026 · ★ MERGED INTO THE OFFICIAL DONKEYCAR",
    desc: "A 5-state Extended Kalman Filter fusing Adafruit BNO08X IMU data with u-blox C099-F9P GPS to eliminate dead-reckoning drift on a self-driving car. Refactored the vehicle's sensor pipeline into vectorized tuples and built backward-compatibility layers so legacy MPU6050/9250 sensors route into the new EKF without crashing the vehicle loop. Shipped upstream into DonkeyCar, the open-source self-driving platform.",
    tags: ["Python", "ROS", "Keras", "Embedded"],
    image: "/projects/gps-imu-fusion.jpg",
    code: "https://github.com/autorope/donkeycar/pull/1237",
    codeLabel: "VIEW PR ↗",
  },
  {
    name: "YouPresent",
    meta: "APR 2025 — FEB 2026 · DEMOED AT AWE XR 2025",
    desc: "A Unity VR project for building public-speaking confidence by simulating a conference stage. Google Gemini reads the presenter's gaze and hand motions to generate coaching feedback, an Adobe Mixamo audience applauds at the end, and a recording camera lets you rewatch yourself as your own avatar from the audience's seat.",
    tags: ["Unity", "C#", "Meta XR", "Gemini"],
    code: "https://github.com/UnityVRProjects/YouPresent",
  },
  {
    name: "Open Your Eyes",
    meta: "OCT 2025 — FEB 2026 · ★ PLAYER'S CHOICE · TRITONWARE GAMEJAM",
    desc: "A 2D rogue-like dungeon crawler built in Unity around a vision-loss mechanic, with a storyline about discovering yourself and regaining your sight. Designed multiple levels and enemy types, and showcased it against 30+ teams at the TritonWare GameJam.",
    tags: ["Unity", "C#", "Game Design"],
    image: "/projects/open-your-eyes.jpg",
    code: "https://github.com/aokhader/OpenYourEyes",
  },
];

export type EarlierProject = {
  name: string;
  desc: string;
  code?: string;
};

export const earlierProjects: EarlierProject[] = [
  {
    name: "BLAIR-MM",
    desc: "Multimodal recommender — RoBERTa + CLIP ViT dual-encoder, ~6× Recall@10 over TF-IDF",
    code: "https://github.com/aokhader/BLAIR-MultiModal",
  },
  {
    name: "Custom Microprocessor",
    desc: "8-bit RISC CPU and a custom ISA in SystemVerilog, validated by RTL simulation",
    code: "https://github.com/aokhader/CustomMicroprocessor",
  },
  {
    name: "BTTAI AJL Kaggle",
    desc: "ViT16 fine-tuned on HAM1000 for equitable skin-cancer detection — 12/75 on the leaderboard",
    code: "https://github.com/aokhader/ucla_ajl_team2",
  },
  {
    name: "YouTubeOffline",
    desc: "CLI YouTube downloader — PyTube + MoviePy",
    code: "https://github.com/aokhader/YouTubeOffLine",
  },
  {
    name: "Visual Graph Algorithms",
    desc: "BFS, SCC and friends in C++, animated step by step in the browser",
    code: "https://github.com/aokhader/GraphAlgorithms",
  },
  {
    name: "Huffman Coding",
    desc: "Compression + encryption in C++ — 25% smaller small files",
    code: "https://github.com/aokhader/HuffmanCoding",
  },
  {
    name: "DevJournal",
    desc: "Led a team of 12 building a local-first journaling platform with CI/CD and end-to-end tests",
    code: "https://github.com/cse110-sp24-group21/cse110-sp24-group21",
  },
  {
    name: "Prediction Model",
    desc: "Published research at the University of Bologna — K-Means clustering to predict poem authorship in Montale's Diario Postumo, 85% accuracy",
  },
];

export type SkillGroup = {
  label: string;
  tint: "cream" | "peach" | "olive";
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "LANGUAGES",
    tint: "cream",
    items: ["Python", "C / C++", "TypeScript", "Go", "C#", "Java", "SQL"],
  },
  {
    label: "ML SYSTEMS",
    tint: "peach",
    items: ["LangChain / LangGraph", "PyTorch", "TensorFlow / Keras", "CUDA", "llama.cpp / Ollama / vLLM"],
  },
  {
    label: "WEB & INFRA",
    tint: "olive",
    items: ["React / Next.js", "FastAPI", "Docker", "GCP", "MySQL"],
  },
];

export type OffHour = { name: string; blurb: string };

export const offHours: OffHour[] = [
  { name: "Reading", blurb: "Perpetually mid-novel. The queue only grows." },
  { name: "Games", blurb: "Plays them. Builds them. Hence this whole page." },
  { name: "Soccer", blurb: "Weekend fixture. Midfield, mostly honest tackles." },
  { name: "Yo-yo", blurb: "String tricks. You met the physics version up top." },
  { name: "Bo staff", blurb: "Yes, really. Ask for a demo in the interview." },
];

export const achievements = [
  "★ Best Overall Project — DS3 Hack Day",
  "★ 2nd Place — c0mpiled-16",
  "★ Best Edge AI & ElevenLabs — DataHacks 2026",
  "★ Player's Choice — TritonWare GameJam",
  "★ Demoed at AWE XR 2025",
  "★ 860+ students taught",
];

export const contact = {
  eyebrow: "// CONTACT",
  heading: "Let’s talk.",
  copy: "One email gets you an engineer who documents everything, demos on time — and yes, still brings the yo-yo.",
  footer: "© 2026 ABDULAZIZ KHADER · HANDCRAFTED IN SAN DIEGO",
};
