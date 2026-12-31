export type Project = {
  title: string
  blurb: string
  stack: string[]
  year: string
  image?: string
  links: { live?: string; source?: string }
}

export type Post = {
  title: string
  date: string
  blurb?: string
  href: string
}

export const site = {
  name: 'Dinesh Seervi',
  firstName: 'Dinesh',
  initials: 'DS',
  location: 'Pune, India',
  timezone: 'Asia/Kolkata',
  email: 'dineshseervi1208@gmail.com',
  phone: '+91 96996 23993',
  phoneHref: 'tel:+919699623993',
  photo: '/profile.jpg',
  resume: '/resume.pdf',
  githubUser: 'DS123-ally',
  socials: {
    github: 'https://github.com/DS123-ally',
    linkedin: 'https://www.linkedin.com/in/dinesh-seervi-00418532b/',
    email: 'mailto:dineshseervi1208@gmail.com',
    buymeacoffee: 'https://buymeacoffee.com/dsally',
  },
  about: [
    'I’m a computer science undergraduate at AISSMS IOIT, Pune (CGPA 8.0/10), building reliable software with Go, Python, and TypeScript at the intersection of systems, retrieval, and agentic workflows.',
    'I actively contribute to open source, with merged pull requests in Kubernetes SIGs (Headlamp), Medusa, Meshery, and KubeStellar, alongside GirlScript Summer of Code.',
    'I speak with developer communities about practical AI engineering—presenting "Beyond Vector Databases" at Cloud Native Community Groups Pune (Aug 2026) and Docker Community Pune on vectorless and reasoning-based retrieval.',
    'Recent builds include GoCrawl, PDFForge, LOCI (a local-first AI coding agent), and Sentra (an adaptive fraud-testing platform).',
    'I’m seeking Software Engineering or AI/ML internship opportunities where systems have to hold up outside a demo.',
  ],
  projects: [
    {
      title: 'GoCrawl',
      blurb: 'A breadth-first web crawler in Go with a fixed worker pool and per-site rate limits that respects robots.txt and crawl delays, streaming results to JSON, JSON Lines, or CSV.',
      stack: ['Go', 'Concurrency', 'CLI'],
      year: '2026',
      image: '/projects/gocrawl.jpg',
      links: { source: 'https://github.com/DS123-ally' },
    },
    {
      title: 'AI Research Agent',
      blurb: 'A graph-based research system that retrieves sources, synthesizes findings, and writes a cited report from a vague question.',
      stack: ['Python', 'LangGraph', 'LangChain', 'Streamlit'],
      year: '2026',
      image: '/projects/ai-research-agent.png',
      links: { source: 'https://github.com/DS123-ally/AI-Research-Agent' },
    },
    {
      title: 'PDForge',
      blurb: 'A private PDF workspace that organizes, converts, and edits files in the browser, with no upload and no account.',
      stack: ['Next.js', 'TypeScript', 'pdf-lib', 'PDF.js'],
      year: '2026',
      image: '/projects/pdforge.png',
      links: {
        live: 'https://pdf-forge-taupe.vercel.app',
        source: 'https://github.com/DS123-ally/PDFForge',
      },
    },
    {
      title: 'Rahasya',
      blurb: 'A 3D street you walk through ten Indian languages, talking to NPCs with voice.',
      stack: ['Next.js', 'Three.js', 'Sarvam AI', 'Supabase'],
      year: '2026',
      image: '/projects/rahasya.png',
      links: {
        live: 'https://rahasya-voice-mystery-adventure.vercel.app',
        source: 'https://github.com/DS123-ally/RAHASYA-Voice-Mystery-Adventure',
      },
    },
    {
      title: 'AI Auto Interview',
      blurb: 'An interview simulator that asks questions, transcribes spoken answers, and scores both technical content and delivery.',
      stack: ['Python', 'RAG', 'Speech AI', 'Streamlit'],
      year: '2025',
      image: '/projects/ai-auto-interview.jpg',
      links: { source: 'https://github.com/DS123-ally/AI-powered-interview-model' },
    },
    {
      title: 'Web Summarizer',
      blurb: 'A retrieval tool that embeds pages and PDFs, then answers questions from the source instead of asking you to read it first.',
      stack: ['LangChain', 'Groq', 'Vector DB', 'RAG'],
      year: '2025',
      image: '/projects/web-summarizer.png',
      links: { source: 'https://github.com/DS123-ally/Web_Summarizer-using-Langchain-Groq' },
    },
  ] as Project[],
  skills: [
    'Go',
    'Python',
    'TypeScript',
    'JavaScript',
    'Java',
    'C++',
    'Next.js',
    'React',
    'FastAPI',
    'Streamlit',
    'Firebase',
    'LangChain',
    'LangGraph',
    'RAG',
    'Groq',
    'Pandas',
    'NumPy',
    'Scikit-learn',
    'TensorFlow',
    'Docker',
    'Kubernetes',
    'AWS',
    'GCP',
    'Git',
    'Linux',
  ],
  skillGroups: {
    Languages: ['Go', 'Python', 'TypeScript', 'JavaScript', 'Java', 'C++'],
    Frontend: ['Next.js', 'React', 'Streamlit'],
    Backend: ['FastAPI', 'Firebase'],
    'AI & Data': ['LangChain', 'LangGraph', 'RAG', 'Groq', 'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow'],
    Cloud: ['Docker', 'Kubernetes', 'AWS', 'GCP', 'Linux'],
  } as Record<string, string[]>,
  experience: [
    {
      period: '2026 — Present',
      role: 'Open Source Contributor',
      org: 'Kubernetes SIGs · Medusa · Meshery · KubeStellar',
      blurb: 'Merged PRs across cloud-native and TypeScript/Go ecosystems: Headlamp (#8422) local-storage fallback & regression tests, Medusa (#16313) per-request query field isolation, Meshery (#21468) accessible toolbar labels, and KubeStellar (#195) OCM Status Addon cleanup.',
    },
    {
      period: 'Mar 2026 — Present',
      role: 'Open Source Contributor',
      org: 'GirlScript Summer of Code',
      blurb: 'Resolving issues and tightening documentation so collaborative repositories stay easier to maintain.',
    },
    {
      period: 'Jul 2025 — Aug 2025',
      role: 'Data Science Intern',
      org: 'Prodigy InfoTech',
      blurb: 'Explored datasets visually and compared models on accuracy, precision, recall, and F1-score.',
    },
    {
      period: 'Jun 2025 — Jul 2025',
      role: 'AI / ML Intern',
      org: 'Edunet Foundation',
      blurb: 'Built TensorFlow and Scikit-learn workflows, then surfaced predictions in Streamlit dashboards.',
    },
  ],
  posts: [
    {
      title: 'HLD vs LLD: The Blueprint and the Wiring Behind Every System You Use',
      date: 'Nov 2026',
      blurb: 'Using a ride booking system to explain two design levels: HLD maps services, scale, and reliability; LLD shapes the classes and patterns inside each component.',
      href: 'https://medium.com/@dineshseervi1208/hld-vs-lld-the-blueprint-and-the-wiring-behind-every-system-you-use-177cc54f73fb?sharedUserId=dineshseervi1208',
    },
    {
      title: 'Monitoring vs Observability: Why Your AI System Needs Both',
      date: 'Nov 2026',
      blurb: 'Monitoring tells you when an AI system is failing; observability helps you understand why. A practical look at why production AI needs both.',
      href: 'https://medium.com/@dineshseervi1208/monitoring-vs-observability-why-your-ai-system-needs-both-a2219b88089e?sharedUserId=dineshseervi1208',
    },
    {
      title: 'MCP Just Went Stateless: What Changed and How to Build for It',
      date: 'Oct 2026',
      blurb: 'The initialize handshake and session IDs are gone. Every MCP request now stands on its own, and that changes how you deploy and build servers.',
      href: 'https://medium.com/@dineshseervi1208/mcp-just-went-stateless-what-changed-and-how-to-build-for-it-04b02ec9ad8e',
    },
    {
      title: 'Agent Harness Engineering: Why the Scaffolding Around Your AI Model Matters More Than the Model Itself',
      date: 'Oct 2026',
      blurb: 'The model is the engine. The harness is the rest of the car: the loop, tools, context, memory, verification, and guardrails that make an agent reliable.',
      href: 'https://medium.com/@dineshseervi1208/agent-harness-engineering-why-the-scaffolding-around-your-ai-model-matters-more-than-the-model-759afb0f4d39',
    },
  ] as Post[],
  recognition: [
    { label: 'Speaker · CNCG Pune', detail: 'Presented "Beyond Vector Databases" comparing vector search and reasoning-based RAG (Aug 2026).' },
    { label: 'Hash-It-Out · 4th Place', detail: 'Built a tool in 8 hours with three teammates to track energy use and estimate carbon emissions of generative AI systems.' },
    { label: 'KubeCon & OpenAI DevDay', detail: 'Attended KubeCon + CloudNativeCon India and OpenAI DevDay Exchange, Bengaluru (2026).' },
    { label: 'Hackathon winner', detail: 'Shipped an AI solution under a time box with a team.' },
    { label: '8+ hackathons', detail: 'Across AI, machine learning, web, and open source.' },
    {
      label: 'OCI AI Foundations',
      detail: 'Oracle Cloud Infrastructure · 2025',
      href: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=60126C04B7C8518BACB6BB8948D459B3864CC1C93BE4327AA507E61912123E7D',
    },
    {
      label: 'HackerRank',
      detail: 'Verified programming and problem solving.',
      href: 'https://www.hackerrank.com/certificates/ba9a1180bc43',
    },
  ],
}
