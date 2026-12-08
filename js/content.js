/* =====================================================================
   SITE CONTENT — edit this file to update the whole website.
   Nothing else needs to change for normal updates.
   Search for "TODO" to find every placeholder you should replace.
   ===================================================================== */

window.SITE = {
  name: "Mariam Mohamed Thabet",
  initials: "MT",
  role: "Software Engineer",

  /* ---------- Links (TODO: replace every placeholder) ---------- */
  links: {
    email: "mariam.mohamed.thabet03@gmail.com",
    linkedin: "https://www.linkedin.com/in/mariam-thabet-482423247",
    github: "https://github.com/Mariam03m",
    upwork: "https://www.upwork.com/freelancers/~015df8655550544440?mp_source=share",
  },

  /* ---------- Hero ---------- */
  hero: {
    eyebrow: "Software Engineer · Python · AI & Machine Learning",
    title: "I turn business problems into",
    titleAccent: "practical software.",
    intro:
      "Computer and Systems Engineering graduate who builds practical, scalable solutions. I combine engineering fundamentals, analytical thinking and business understanding, and I'm currently deepening my skills in full-stack development and Agentic AI.",
    primaryCta: { label: "View My Work", href: "#projects" },
    secondaryCta: { label: "Let's Work Together", href: "#contact" },
    chips: ["Python", "Computer Vision", "Agentic AI"],
  },

  /* ---------- About ---------- */
  about: {
    heading: "Engineering mindset, business understanding",
    paragraphs: [
      "I'm a Computer and Systems Engineering graduate from Assiut University and a software engineer who enjoys building practical, scalable solutions. My foundation is in programming, data structures and algorithms, embedded systems and software testing.",
      "I care about the problem behind a project as much as the code. I like to understand what a client is trying to achieve, ask the right questions, and turn requirements into something that works and can be maintained.",
      "Right now I'm learning Open Source Full Stack Development with Agentic AI, which is extending my work into modern web development, AI-powered applications and intelligent software agents.",
    ],
    pillars: [
      {
        icon: "code",
        title: "Engineering",
        text: "Strong technical foundations and structured problem-solving.",
      },
      {
        icon: "target",
        title: "Business",
        text: "Understanding client needs and the goals behind a request.",
      },
      {
        icon: "sparkles",
        title: "Innovation",
        text: "Curiosity about AI, Agentic AI and modern software solutions.",
      },
    ],
    goalsTitle: "Where I'm heading",
    goals:
      "To grow into an engineer who builds reliable, AI-enabled software that creates real value for the people who use it, and to keep learning with every project.",
    interests: [
      "Software Engineering",
      "Full-Stack Web Development",
      "AI and Machine Learning",
      "Generative AI & LLM Applications",
      "Agentic AI",
      "Software Testing & QA",
      "Business Analysis",
    ],
  },

  /* ---------- Value proposition ---------- */
  value: {
    kicker: "How I work",
    quote:
      "I don't just write code. I understand the problem behind the project, think about the business goals, and work toward building solutions that create real value.",
    points: [
      { icon: "compass", title: "Business requirements", text: "I start by understanding what you need and why." },
      { icon: "puzzle", title: "Analytical thinking", text: "I break problems down and reason about trade-offs." },
      { icon: "message", title: "Clear communication", text: "Straightforward updates and honest questions." },
      { icon: "zap", title: "Fast learner", text: "I pick up new technologies when a project calls for them." },
      { icon: "search", title: "Attention to detail", text: "Careful testing and a habit of checking edge cases." },
      { icon: "users", title: "Collaboration", text: "Comfortable working with teams and stakeholders." },
      { icon: "lightbulb", title: "Ideas into solutions", text: "Turning rough ideas into practical software." },
    ],
  },

  /* ---------- Skills ---------- */
  skills: [
    {
      icon: "terminal",
      title: "Programming Languages",
      items: ["Python", "C++", "C", "JavaScript", "SQL"],
    },
    {
      icon: "cpu",
      title: "AI & Machine Learning",
      items: [
        "Machine Learning",
        "Deep Learning",
        "Computer Vision",
        "TensorFlow",
        "PyTorch",
        "Keras",
        "Scikit-learn",
        "OpenCV",
        "YOLOv8",
      ],
    },
    {
      icon: "layers",
      title: "Software Engineering",
      items: [
        "Object-Oriented Programming",
        "Data Structures & Algorithms",
        "Git & GitHub",
        "API Testing",
        "Software Testing",
        "Embedded Systems",
      ],
    },
  ],
  learning: {
    title: "Currently Learning",
    note: "Open Source Full Stack Development with Agentic AI",
    items: [
      "Full-Stack Development",
      "Agentic AI",
      "Generative AI",
      "LLM-powered applications",
      "AI Agents",
    ],
  },

  /* ---------- Services ---------- */
  services: [
    {
      icon: "terminal",
      title: "Python Development",
      text: "Scripts, tools, automation and back-end logic written in clean, readable Python.",
    },
    {
      icon: "layers",
      title: "Software Development",
      text: "Well-structured applications built on solid OOP, data-structure and algorithm foundations.",
    },
    {
      icon: "cpu",
      title: "AI & Machine Learning Solutions",
      text: "Machine learning and deep learning models with TensorFlow, PyTorch, Keras and Scikit-learn.",
    },
    {
      icon: "eye",
      title: "Computer Vision Applications",
      text: "Image and video understanding with OpenCV and YOLOv8-based detection.",
    },
    {
      icon: "globe",
      title: "Web Development",
      text: "Modern, responsive web applications. This is an area I'm actively growing through full-stack and Agentic AI study.",
    },
    {
      icon: "bug",
      title: "Software Testing & QA",
      text: "Software and API testing to catch issues early and support quality and validation work.",
    },
    {
      icon: "compass",
      title: "Problem Solving & Requirements Analysis",
      text: "Turning vague business needs into clear technical requirements and a sensible plan.",
    },
  ],

  /* ---------- Projects ----------
     github: ""  -> shows a muted "Repository coming soon" tag
     github: "https://github.com/you/repo" -> shows a working link
     items: add entries to the list on projects 3 & 4 as you finish work.   */
  projectsIntro:
    "A selection of work and initiatives. Repository links are being added as projects are published.",
  projects: [
    {
      id: "injecto",
      featured: true,
      status: "Featured",
      icon: "shield",
      logo: "assets/injecto-logo.png",
      image: "assets/injecto-thumbnail.svg",
      imageAlt: "Creative diagram of fault injection testing across the AUTOSAR memory stack",
      title: "INJECTO",
      subtitle: "AUTOSAR Memory Stack Fault Injection · FreeRTOS Edition",
      description:
        "An automated software-in-the-loop test framework that injects configurable faults into the AUTOSAR Memory Stack, runs campaigns on an emulated STM32F107VC with Renode, and produces ISO 26262-traceable compliance reports.",
      highlights: [
        "14 fault models across six fault families, using non-intrusive macro hooks",
        "JSON-driven test campaigns run on emulated ARM hardware",
        "PDF and Excel reports trace results to ISO 26262 software requirements",
      ],
      tech: ["C", "Python", "FreeRTOS 11.3.0", "AUTOSAR", "Renode", "STM32F107VC", "ISO 26262"],
      github: "https://github.com/GP-Fault-Injetion/FaultInjection_FrameWork_FreeRTOS_Version",
    },
    {
      id: "vatreena",
      status: "Initiative",
      icon: "users",
      image: "assets/vatreena-initiative-thumbnail.svg",
      imageAlt: "Colorful artwork representing Vatreena's student arts, events, and workshops initiative",
      title: "Vatreena",
      subtitle: "Founder · Student creative initiative",
      description:
        "Founded and developed a student-oriented initiative focused on organizing artistic events, workshops and creative experiences.",
      highlights: [
        "Leadership: set the vision and led the initiative",
        "Business development and event planning",
        "Team coordination across creative work",
        "Digital platform vision",
      ],
      tech: ["Leadership", "Business Development", "Team Coordination", "Event Organization"],
      github: "", // optional
    },
    {
      id: "vatreena-game",
      status: "Game",
      icon: "target",
      logo: "assets/vatreena-logo.png",
      image: "assets/vatreena-game-thumbnail.svg",
      imageAlt: "Colorful tote bags and targets representing Vatreena's color-matching arcade game",
      title: "Vatreena Color-Matching Game",
      subtitle: "Fast-paced arcade game · Python · Pygame",
      description:
        "A reflex-based arcade game where players select a color and shoot matching tote bags before time runs out. The pace increases as the round progresses, and the game saves high scores automatically.",
      highlights: [
        "Match shot colors to tote bags to score points",
        "Avoid plastic enemies and manage limited lives",
        "Use arrow keys and space bar to control gameplay",
      ],
      tech: ["Python", "Pygame"],
      github: "https://github.com/Mariam03m/Vatreena_game",
    },
    {
      id: "ai-ml",
      status: "Growing collection",
      icon: "cpu",
      image: "assets/ai-ml-thumbnail.svg",
      imageAlt: "Neural network illustration representing the AI and machine learning project collection",
      title: "AI & Machine Learning Projects",
      subtitle: "Machine learning · Deep learning · Computer vision",
      description:
        "Selected work across machine learning, deep learning and computer vision.",
      tech: ["TensorFlow", "PyTorch", "Keras", "Scikit-learn", "OpenCV", "YOLOv8"],
      github: "", // TODO: link to a repo or a GitHub topic page
      items: [
        {
          title: "Plant Disease Detection",
          text: "A Streamlit web app that classifies plant leaf images into 39 disease classes using a fine-tuned VGG16 model.",
          tech: ["Python", "TensorFlow", "VGG16", "Streamlit"],
          github: "https://github.com/Mariam03m/plant_Disease_detection",
          image: "assets/plant-disease-thumbnail.svg",
          imageAlt: "Illustrated plant leaf with a disease detection scan",
        },
      ],
    },
    {
      id: "web-ai",
      status: "In progress",
      icon: "globe",
      image: "assets/web-ai-thumbnail.svg",
      imageAlt: "Abstract browser window and connected nodes representing web development and AI learning",
      title: "Web Development & AI Applications",
      subtitle: "From my Open Source Full Stack Development with Agentic AI journey",
      description:
        "Projects built while learning full-stack development and Agentic AI. This section grows as each project is completed.",
      tech: ["JavaScript", "Full-Stack", "LLM Apps", "AI Agents"],
      github: "", // TODO
      items: [
        // TODO: add projects as you finish them, for example:
        // { title: "Project name", text: "What it does and what you learned.", tech: ["JavaScript", "LLM"], github: "https://github.com/...", live: "https://..." },
      ],
    },
  ],

  /* ---------- Education & training ---------- */
  education: [
    {
      icon: "graduation",
      title: "Computer and Systems Engineering",
      org: "Assiut University",
      text: "Engineering foundations in programming, data structures and algorithms, embedded systems and software engineering.",
      // period: "2019 – 2024", // TODO: optional, add real dates
    },
  ],
  training: [
    {
      icon: "book",
      title: "Open Source Full Stack Development with Agentic AI",
      org: "Information Technology Institute (ITI)",
      period: "9 months",
      status: "In progress",
      text: "Modern web development, AI-powered applications and intelligent software agents.",
    },
    // TODO: add real AI / ML / software engineering courses and certificates, for example:
    // { icon: "award", title: "Course or certificate name", org: "Provider", status: "Completed", text: "Optional note.", url: "https://credential-link" },
  ],

  /* ---------- Contact ---------- */
  contact: {
    heading: "Let's build something useful together",
    text: "Have a project, an idea, or a problem that needs a clear technical solution? Send me a message with a few details and I'll get back to you.",
    cta: "Email me",
  },

  /* ---------- SEO (also edit the <head> in index.html) ---------- */
  seo: {
    siteUrl: "https://mariam03m.github.io",
  },
};
