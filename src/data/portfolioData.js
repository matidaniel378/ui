export const PORTFOLIO_DATA = {
  center: {
    name: "Abenezer Tegenu",
    title: "AI & Spatial Systems Engineer",
    tagline: "Architecting Intelligent Systems, Autonomous AI & Spatial Web Experiences",
    bio: "Pioneering software engineer specializing in scalable AI pipelines, Python systems architecture, spatial React/Three.js interfaces, and product ventures like Zenny.",
    location: "Global / Remote",
    status: "Available for High-Impact Projects",
    stats: [
      { label: "Years Experience", value: "5+" },
      { label: "Systems Deployed", value: "25+" },
      { label: "AI Models Trained", value: "100+" },
      { label: "Pipeline Reliability", value: "99.9%" }
    ],
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "mailto:abenezer@example.com"
    }
  },

  planets: [
    {
      id: "ai",
      name: "AI",
      subtitle: "Machine Learning & Autonomous Agents",
      color: "#00f3ff",
      emissive: "#00b8d4",
      size: 1.6,
      distance: 9,
      speed: 0.008,
      tilt: 0.15,
      hasRings: false,
      textureStyle: "cyberGrid",
      icon: "Brain",
      description: "Building state-of-the-art artificial intelligence models, LLM agents, multi-modal vision systems, and automated retrieval-augmented generation (RAG) architectures.",
      skills: ["PyTorch", "TensorFlow", "Gemini API", "OpenAI", "LangChain", "Vector DBs", "Computer Vision", "Agentic Workflows"],
      projects: [
        {
          title: "OmniVision AI Engine",
          description: "Real-time multimodal video & document intelligence system capable of semantic search across thousands of video frames in milliseconds.",
          tags: ["Gemini API", "PyTorch", "FastAPI", "Vector Search"],
          metrics: "10x Faster Search",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          title: "Agentic Swarm Framework",
          description: "Autonomous multi-agent orchestration engine for complex task decomposition, automated code auditing, and synthetic data synthesis.",
          tags: ["Python", "LangChain", "LLMs", "AsyncIO"],
          metrics: "94% Task Completion Rate",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          title: "NeuroRAG Hybrid Search",
          description: "Enterprise knowledge retrieval engine combining sparse BM25 and dense neural embeddings with reranking models.",
          tags: ["Qdrant", "Hugging Face", "Python", "Docker"],
          metrics: "Sub-50ms Latency",
          demoUrl: "#",
          githubUrl: "#"
        }
      ]
    },
    {
      id: "python",
      name: "Python",
      subtitle: "Backend Systems & Cloud Engineering",
      color: "#f59e0b",
      emissive: "#d97706",
      size: 2.1,
      distance: 14,
      speed: 0.005,
      tilt: 0.25,
      hasRings: true,
      ringColor: "#fbbf24",
      textureStyle: "gasGiant",
      icon: "Code2",
      description: "Architecting high-throughput backend services, distributed data pipelines, asynchronous web APIs, and automated cloud infrastructure solutions.",
      skills: ["Python 3.12+", "FastAPI", "Django", "AsyncIO", "BigQuery", "Docker & K8s", "PySpark", "Redis & Celery"],
      projects: [
        {
          title: "FastPipeline Core Gateway",
          description: "Ultra-low-latency async REST and GraphQL API gateway capable of processing over 50,000 requests per second with microsecond overhead.",
          tags: ["FastAPI", "AsyncIO", "Redis", "Docker"],
          metrics: "50k req/sec throughput",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          title: "DataStream ETL Pipeline",
          description: "Automated serverless data orchestration framework ingesting terabytes of streaming data directly into Cloud BigQuery ML models.",
          tags: ["Python", "GCP", "BigQuery", "Apache Beam"],
          metrics: "Terabyte Scale Processing",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          title: "PyCloud Security Auditor",
          description: "Automated CLI and Python SDK for multi-cloud infrastructure auditing, vulnerability scanning, and IAM compliance enforcement.",
          tags: ["Python", "CLI", "AWS/GCP API", "Security"],
          metrics: "100% Policy Compliance",
          demoUrl: "#",
          githubUrl: "#"
        }
      ]
    },
    {
      id: "react",
      name: "React",
      subtitle: "Spatial UI & High-Performance Web",
      color: "#38bdf8",
      emissive: "#0284c7",
      size: 1.8,
      distance: 19,
      speed: 0.0035,
      tilt: 0.08,
      hasRings: false,
      textureStyle: "crystalline",
      icon: "Atom",
      description: "Crafting spatial web experiences, 3D WebGL scenes, interactive design systems, and responsive applications with seamless micro-animations.",
      skills: ["React 19", "Next.js", "Three.js / R3F", "TypeScript", "GSAP", "Tailwind CSS", "WebGL Shaders", "State Management"],
      projects: [
        {
          title: "Vision Spatial UI Kit",
          description: "Apple Vision Pro inspired glassmorphic UI library featuring dynamic backdrop blurring, spatial audio triggers, and 3D depth layers.",
          tags: ["React", "Tailwind CSS", "GSAP", "Glassmorphism"],
          metrics: "60 FPS Smooth Render",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          title: "HyperDash Financial Telemetry",
          description: "Real-time high-frequency trading dashboard with custom canvas charts, WebSockets telemetry sync, and instant layout customization.",
          tags: ["Next.js", "TypeScript", "WebSockets", "Canvas"],
          metrics: "<10ms Render Update",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          title: "AudioVisual 3D Shader Engine",
          description: "Browser-based WebGL audio visualizer rendering dynamic 3D geometry deformation synchronized to live microphone or audio playback.",
          tags: ["Three.js", "WebGL", "Web Audio API", "GLSL"],
          metrics: "Interactive 3D Sound",
          demoUrl: "#",
          githubUrl: "#"
        }
      ]
    },
    {
      id: "zenny",
      name: "Zenny",
      subtitle: "Flagship Financial AI Venture",
      color: "#a855f7",
      emissive: "#7e22ce",
      size: 2.3,
      distance: 25,
      speed: 0.0025,
      tilt: 0.32,
      hasRings: true,
      ringColor: "#c084fc",
      textureStyle: "bioTerra",
      icon: "Sparkles",
      description: "Zenny is an innovative AI-driven financial intelligence product designed to transform personal and business wealth management into an intuitive, stress-free experience.",
      skills: ["Product Vision", "AI Wealth Advisor", "Banking Integrations", "Full-Stack Tech", "Security Vault", "UI/UX Design"],
      projects: [
        {
          title: "Zenny Automated Budget AI",
          description: "Smart transaction categorization engine utilizing zero-shot classification to auto-group expenses and project 6-month cash flow.",
          tags: ["AI Model", "React Native", "FastAPI", "Fintech"],
          metrics: "98.5% Auto-Category Accuracy",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          title: "Zenny Wealth Strategy Assistant",
          description: "Conversational generative AI financial advisor delivering personalized actionable recommendations to optimize savings and investments.",
          tags: ["Gemini LLM", "RAG", "Python", "React"],
          metrics: "25% Avg User Savings Growth",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          title: "Zenny Encrypted Vault",
          description: "Military-grade end-to-end encrypted storage architecture keeping user bank credentials and sensitive financial ledgers safe.",
          tags: ["Cryptography", "Zero-Knowledge", "OAuth2", "Security"],
          metrics: "256-bit AES Encryption",
          demoUrl: "#",
          githubUrl: "#"
        }
      ]
    },
    {
      id: "projects",
      name: "Projects",
      subtitle: "Complete Portfolio & Lab Showcase",
      color: "#ec4899",
      emissive: "#be185d",
      size: 1.7,
      distance: 31,
      speed: 0.0018,
      tilt: 0.12,
      hasRings: false,
      textureStyle: "metallicTech",
      icon: "FolderGit2",
      description: "A curated galaxy of open-source contributions, experimental WebGL shaders, developer tools, and full-stack software products.",
      skills: ["Full-Stack Architecture", "System Design", "Open Source", "Performance Tuning", "DevOps", "Technical Writing"],
      projects: [
        {
          title: "Solaris 3D Spatial System",
          description: "The futuristic 3D solar system interactive portfolio experience you are exploring right now, featuring R3F, procedural textures & GSAP.",
          tags: ["Three.js", "React", "GSAP", "Procedural Shaders"],
          metrics: "100% Interactive 3D",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          title: "DevFlow CLI Utility",
          description: "Developer workspace companion CLI tool for automated Git workflow enforcement, branch linting, and instant environment setup.",
          tags: ["Node.js", "CLI", "Git Hooks", "TypeScript"],
          metrics: "10k+ Downloads",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          title: "Nexus Multi-Cloud Monitor",
          description: "Unified monitoring dashboard connecting GCP, AWS, and Azure metric streams into a single real-time anomaly detection interface.",
          tags: ["React", "Python", "GraphQL", "TimescaleDB"],
          metrics: "Real-Time Telemetry",
          demoUrl: "#",
          githubUrl: "#"
        }
      ]
    }
  ]
};
