/*
 * Site content.
 *
 * Project images: put files in images/projects/ and list them in `images`.
 * The first image is the cover; any extra images open in a gallery on click.
 * Projects with no image (or a missing file) show a styled placeholder.
 */

const PROJECTS = [
  {
    id: "spot-rl",
    featured: true,
    title: "Teaching Boston Dynamics' SPOT with Reinforcement Learning",
    context: "Senior Honors Thesis · Colby INSITE Lab",
    period: "Jun 2025 – May 2026",
    category: "ai",
    description:
      "Built reinforcement-learning simulations in NVIDIA Isaac Lab and trained locomotion policies for Boston Dynamics' SPOT using Proximal Policy Optimization, then carried them across the sim-to-real gap onto the physical robot via an NVIDIA Jetson AGX Orin.",
    highlights: [
      "+30% task completion rate on physical hardware",
      "+20% policy robustness from domain randomization",
      "Presented at Colby Liberal Arts Symposium 2026",
    ],
    tags: ["Isaac Lab", "PPO", "Jetson AGX Orin", "Python", "PyTorch"],
    images: ["images/projects/spot-rl-1.jpg"],
    links: [],
  },
  {
    id: "fsae-dashboard",
    featured: true,
    title: "Real-Time Dashboard for an Electric Race Car",
    context: "Embedded Software Lead · Dartmouth Formula Racing",
    period: "Sep 2024 – Present",
    category: "embedded",
    description:
      "Designed, prototyped and deployed a low-latency real-time driver dashboard using high-performance C libraries. Also debugged the car's FreeRTOS vehicle-control firmware, tracing an invalid throttle signal that was blocking Drive/Reverse engagement.",
    highlights: [
      "3× faster than the previous dashboard",
      "Restored correct vehicle-state operation in firmware",
    ],
    tags: ["C", "FreeRTOS", "SocketCAN", "pigpio", "libwebsockets"],
    images: ["images/projects/fsae-dashboard-1.jpg"],
    links: [],
  },
  {
    id: "nasa-rascal",
    featured: true,
    title: "NASA RASC-AL 2027: Roads on the Moon",
    context: "Engineering Capstone · Dartmouth",
    period: "Sep 2026 – Present",
    category: "hardware",
    description:
      "Working with a 17-person team to design a system that builds and maintains enduring transit pathways on the lunar surface. I authored an independent technical addendum testing whether sintered-regolith roads on the Shackleton–de Gerlache ridge can be paved within the mission timeline on available surface power, comparing microwave and solar sintering.",
    highlights: [
      "17-person interdisciplinary team",
      "Independent power and timeline feasibility study",
    ],
    tags: ["Systems Engineering", "Power Analysis", "Space"],
    images: ["images/projects/nasa-rascal-1.jpg"],
    links: [],
  },
  {
    id: "comp-husim",
    featured: true,
    title: "Comp-HuSim: Persistent Digital Personalities",
    context: "ML Research · Davis Institute for AI, Colby",
    period: "Jun 2023 – May 2024",
    category: "ai",
    description:
      "Designed and developed a generative-AI simulation platform that models persistent digital human personalities with Large Language Model agents and prompt engineering. Published at ACM UMAP '24.",
    highlights: [
      "Published at ACM UMAP '24",
      "LLM agents with persistent memory and personality",
    ],
    tags: ["Python", "LLMs", "Prompt Engineering"],
    images: ["images/projects/comp-husim-1.jpg"],
    links: [],
  },
  {
    id: "yalnix",
    title: "Yalnix Operating System",
    context: "Systems",
    category: "systems",
    description:
      "A UNIX-like OS kernel that simulates low-level hardware interactions, including process scheduling, concurrency and virtual memory management. It supports 20+ concurrent user programs without errors.",
    tags: ["C", "GDB", "Valgrind"],
    images: ["images/projects/yalnix-1.jpg"],
    links: [{ label: "GitHub", url: "https://github.com/saadiqnafis/yalnix" }],
  },
  {
    id: "tiny-search-engine",
    title: "Tiny Search Engine",
    context: "Systems",
    category: "systems",
    description:
      "A C search engine that crawls, indexes and queries webpages, answering queries in under 100 ms across 10,000 pages and covered by 200+ unit tests.",
    tags: ["C", "Shell", "GDB", "Valgrind"],
    images: ["images/projects/tiny-search-engine-1.jpg"],
    links: [{ label: "GitHub", url: "https://github.com/saadiqnafis/Tiny-Search-Engine" }],
  },
  {
    id: "morse-fpga",
    title: "FPGA Morse Code Converter",
    context: "Digital Design",
    category: "hardware",
    description:
      "Led a team of 3 to build a Morse code converter on an FPGA using top-down RTL design, with signal timing optimized through synthesis and static timing analysis.",
    tags: ["VHDL", "Vivado", "FPGA"],
    images: ["images/projects/morse-fpga-1.jpg"],
    links: [{ label: "GitHub", url: "https://github.com/saadiqnafis/Morse-Code-Converter" }],
  },
  {
    id: "goodreads-wrapped",
    title: "Goodreads Wrapped",
    context: "Full-Stack",
    category: "web",
    description:
      "A full-stack app on GCP that turns raw Goodreads data into insights about your reading habits and uses an LLM for personalized recommendations.",
    tags: ["React", "Node.js", "MongoDB", "Python", "GCP"],
    images: ["images/projects/goodreads-wrapped-1.jpg"],
    links: [],
  },
  {
    id: "text-to-3d",
    title: "Text-to-3D Object Generation",
    context: "ML Research · Davis Institute for AI",
    category: "ai",
    description:
      "A model built on Neural Radiance Fields and diffusion models that generates 3D objects from text prompts, cutting manual 3D design time by 50%.",
    tags: ["PyTorch", "NeRF", "Diffusion"],
    images: ["images/projects/text-to-3d-1.jpg"],
    links: [],
  },
  {
    id: "http-garden",
    title: "HTTP Garden",
    context: "Security Research · Dartmouth Trust Lab",
    category: "systems",
    description:
      "Contributed to a differential-testing framework for HTTP servers on Linux, finding and reporting exploitable parsing bugs in real-world web servers.",
    tags: ["Linux", "Differential Testing", "Security"],
    images: ["images/projects/http-garden-1.jpg"],
    links: [{ label: "GitHub", url: "https://github.com/narfindustries/http-garden" }],
  },
  {
    id: "wits-workout",
    title: "WITS Workout Platform",
    context: "Wellness in the Schools",
    category: "web",
    description:
      "A movement platform that helps K–12 educators bring workout, dance, yoga and mindfulness videos into the school day. It includes a React admin panel for managing content and tracking usage.",
    tags: ["React", "Admin Dashboard"],
    images: ["images/projects/wits-workout-1.jpg"],
    links: [],
  },
  {
    id: "image-classifier",
    title: "CNN Image Classifier",
    context: "Machine Learning",
    category: "ai",
    description:
      "A convolutional neural network built from scratch in TensorFlow that reaches ~98% accuracy on MNIST, plus an optimized MLP baseline.",
    tags: ["Python", "TensorFlow", "Jupyter"],
    images: ["images/projects/image-classifier-1.jpg"],
    links: [{ label: "GitHub", url: "https://github.com/saadiqnafis/Image-Classifier" }],
  },
];

const CATEGORIES = {
  all: "All",
  ai: "AI & Robotics",
  systems: "Systems",
  embedded: "Embedded",
  hardware: "Hardware",
  web: "Web",
};

const EXPERIENCE = {
  Industry: [
    {
      role: "Software Engineering Intern",
      org: "Nearpeer",
      place: "Orono, ME",
      period: "May 2026 – Aug 2026",
      points: [
        "Launched an end-to-end offer-creation workflow in React that lets admins publish promotional offers through image uploads, cutting creation time by ~50% for a platform serving 10,000+ students.",
        "Diagnosed and fixed a direct-messaging rendering bug that hid user names in friend lists, restoring visibility for 100% of affected accounts.",
      ],
    },
    {
      role: "Software Engineering Intern",
      org: "Wellness in the Schools",
      place: "Remote",
      period: "Jul 2025 – Nov 2025",
      points: [
        "Developed the WITS Workout platform, integrating workout, dance, yoga and mindfulness videos for preschool through high school classrooms.",
        "Built a React admin panel for managing videos and tracking user performance, improving efficiency by 50%.",
      ],
    },
    {
      role: "Software Developer Intern",
      org: "Remark",
      place: "Boston, MA",
      period: "Jun 2024 – Aug 2024",
      points: [
        "Implemented Retool analytics interfaces over a GraphQL API, letting Operations disaggregate satisfaction data for 100,000+ customers and cutting retrieval time by 50%.",
        "Engineered a SQL-backed dashboard tracking the company's key metrics and their rates of change.",
        "Built a JavaScript web app that spins up sales demo environments, reducing time spent by 90%.",
      ],
    },
  ],
  Research: [
    {
      role: "Robotics & RL Research Assistant (Honors Thesis)",
      org: "Colby College INSITE Lab",
      place: "Waterville, ME",
      period: "Jun 2025 – May 2026",
      points: [
        "Built RL simulations in NVIDIA Isaac Lab using PPO to train Boston Dynamics' SPOT, advised by Prof. Stacy Doore.",
        "Transferred policies sim-to-real on a Jetson AGX Orin, improving physical task completion by 30% and policy robustness by 20%.",
      ],
    },
    {
      role: "Research Assistant",
      org: "Dartmouth College Trust Lab",
      place: "Hanover, NH",
      period: "Mar 2025 – Jun 2025 · Sep 2026 – Present",
      points: [
        "Enhanced HTTP Garden, a differential-testing framework for web servers, identifying and reporting exploitable bugs.",
      ],
    },
    {
      role: "Machine Learning Research Assistant",
      org: "Davis Institute for AI, Colby College",
      place: "Waterville, ME",
      period: "Jun 2023 – May 2024",
      points: [
        "Built Comp-HuSim, an LLM-agent platform simulating persistent digital personalities (published at ACM UMAP '24).",
        "Built a NeRF + diffusion text-to-3D model, reducing manual 3D design time by 50%.",
      ],
    },
  ],
  Engineering: [
    {
      role: "Embedded Software Team Lead",
      org: "Dartmouth Formula Racing",
      place: "Hanover, NH",
      period: "Sep 2024 – Present",
      points: [
        "Designed and deployed a low-latency real-time dashboard in C (pigpio, SocketCAN, libwebsockets), achieving a 3× speedup.",
        "Debugged FreeRTOS vehicle-control firmware, isolating an invalid throttle signal blocking Drive/Reverse engagement.",
      ],
    },
    {
      role: "NASA RASC-AL 2027 Team",
      org: "Dartmouth Engineering Capstone",
      place: "Hanover, NH",
      period: "Sep 2026 – Present",
      points: [
        "Designing a system to build and maintain lunar transit pathways with a 17-person team.",
        "Authored a technical addendum comparing microwave and solar sintering for regolith roads.",
      ],
    },
  ],
  Teaching: [
    {
      role: "Undergraduate Teaching Assistant",
      org: "Dartmouth Computer Science",
      place: "Hanover, NH",
      period: "Jan 2025 – Jun 2025 · Sep 2026 – Present",
      points: [
        "TA for Intro to Programming, Data Structures & Reasoning, and Operating Systems; ran weekly sections of 7–8 students.",
        "Helped students build Yalnix, a UNIX-like operating system, for their final project.",
      ],
    },
    {
      role: "Teaching Assistant",
      org: "Colby Computer Science",
      place: "Waterville, ME",
      period: "Jan 2023 – May 2024 · Sep 2025 – May 2026",
      points: [
        "TA for 5 semesters across Data Structures & Algorithms, Data Analysis & Visualization, Programming Languages and Neural Networks.",
        "Debugged 5,000+ lines of student code with 95% positive feedback.",
      ],
    },
    {
      role: "Lab Teaching Assistant",
      org: "Dartmouth Physics",
      place: "Hanover, NH",
      period: "Sep 2024 – Jun 2025 · Sep 2026 – Present",
      points: ["Guided lab groups of 20+ students through experiments and answered their questions."],
    },
  ],
  Leadership: [
    {
      role: "Executive Member",
      org: "Dartmouth Programming Board",
      place: "Hanover, NH",
      period: "Sep 2024 – Jun 2025 · Sep 2026 – Present",
      points: ["Managed a $250,000 annual budget with a 15-student team planning events and concerts."],
    },
    {
      role: "Co-Chair",
      org: "Colby Student Programming Board",
      place: "Waterville, ME",
      period: "Sep 2023 – May 2024 · Sep 2025 – May 2026",
      points: ["Organized inclusive events for 1,000+ students, managing planning, communication and budgets."],
    },
  ],
};
