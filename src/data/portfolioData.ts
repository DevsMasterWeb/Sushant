import { 
  BarChart3, 
  Briefcase, 
  Code2, 
  FileText, 
  Cpu, 
  Layers, 
  Database, 
  Users, 
  Globe,
  Camera,
  LineChart,
  Terminal,
  Search,
  BookOpen
} from 'lucide-react';

export const personalInfo = {
  name: "Sushant Subedi",
  title: "Aspiring Business Analyst & IT Project Management Professional",
  secondaryTitle: "Building UdyamFlow",
  email: "subedisushant781@gmail.com",
  phone: "9865295880",
  location: "Kathmandu, Nepal",
  linkedin: "https://www.linkedin.com/in/sushant-subedi-444991323",
  website: "https://www.sushantsubedi1.com.np/",
  avatar: "/profile.png",
  tagline: "I help connect business needs with practical technology solutions through requirement analysis, documentation, project coordination, process improvement, and system thinking.",
  heroBadges: [
    "Business Analysis",
    "IT Project Management",
    "Business Development",
    "Documentation",
    "SDLC"
  ]
};

export const aboutMe = {
  bio: "I am an IT student and the Founder of UdyamFlow, an aspiring Business Analyst and IT Project Management professional. I have experience in academic projects, web-based systems, documentation, project planning, and business process analysis. Currently, I am leading the development of UdyamFlow, a SaaS ecosystem designed to empower local businesses in Nepal. My interest lies in understanding complex business problems, gathering precise requirements, and delivering practical technology solutions that drive operational efficiency.",
  cards: [
    {
      title: "Business Mindset",
      description: "Requirement analysis, process improvement, stakeholder understanding.",
      icon: BarChart3
    },
    {
      title: "Technical Foundation",
      description: "Web systems, databases, SDLC, SQL, documentation.",
      icon: Cpu
    },
    {
      title: "Professional Strength",
      description: "Communication, coordination, structured thinking, problem-solving.",
      icon: Users
    }
  ]
};

export const careerFocus = [
  {
    title: "Business Analysis",
    description: "Understanding business needs, gathering requirements, preparing use cases, analyzing processes, and supporting better decision-making.",
    icon: Search
  },
  {
    title: "IT Project Coordination",
    description: "Supporting project planning, timelines, milestones, documentation, risk tracking, and communication between technical and non-technical stakeholders.",
    icon: Briefcase
  },
  {
    title: "Business Development in Tech",
    description: "Understanding client problems, presenting technology solutions, communicating value, and supporting software business growth.",
    icon: Globe
  },
  {
    title: "Technical Documentation & System Thinking",
    description: "Creating clear documents, workflows, reports, system descriptions, and structured project materials.",
    icon: FileText
  }
];

export const projects = [
  {
    id: "udyamflow",
    title: "UdyamFlow: Empowering Local Businesses",
    category: "SaaS / Business Automation",
    description: "Building a streamlined business management ecosystem designed specifically for the Nepali market, focusing on workflow automation and operational efficiency.",
    role: "Founder & CEO",
    skills: ["Requirement Analysis", "Product Strategy", "Market Research", "Workflow Automation", "User Experience"],
    problem: "Small and medium enterprises in Nepal often struggle with fragmented processes and lack of specialized local business tools.",
    outcome: "Currently in development, focusing on solving core liquidity and operational visibility challenges for local entrepreneurs.",
    learning: "Transitioning from analyst to venture builder requires deep empathy for the end-user's daily friction points.",
    link: "https://udyam-flow.vercel.app/"
  },
  {
    id: "scholar-ai",
    title: "ScholarAI: Your Intelligent Academic Assistant",
    category: "AI / Research Tool",
    description: "A full-stack research tool that helps academics and students go from 'Raw PDF' to a structured 'Literature Review' in under 60 seconds.",
    role: "Product Visionary / Developer",
    skills: ["React", "Vite", "Tailwind CSS", "Gemini-3-Flash", "Pinecone", "Firebase", "Node.js"],
    problem: "Academic research is slow and manual; processing dozens of papers manually takes weeks.",
    outcome: "Created a RAG system allowing instant literature reviews and semantic search across personal libraries.",
    learning: "Mastered collaborative AI building by pairing vision with advanced coding agents.",
    link: "https://scholarai-bkxx.onrender.com/",
    longDescription: "I built this project with significant assistance from Google AI Studio's advanced coding agents. By pairing my product vision with AI assistance, I was able to build, debug, and deploy a complex RAG (Retrieval-Augmented Generation) system in record time.",
    features: [
      "Automated Lit Review: Generates structured methodology, findings, and discussion blocks.",
      "Library Chat: Upload multiple PDFs and 'chat' with your entire library at once.",
      "Deep Search: Search for sources outside your library using specialized research crawlers.",
      "Instant Citations: APA and MLA citations generated automatically."
    ],
    techStack: {
      frontend: "React + Vite + Tailwind CSS",
      llm: "Google Gemini-3-Flash",
      vectorDb: "Pinecone",
      search: "Tavily AI",
      backend: "Node.js + Firebase + Firestore"
    }
  },
  {
    id: "nextgen-it",
    title: "NextGen IT Solutions",
    category: "Project Management / Research",
    description: "Conducted a feasibility study and project management plan for a website development project.",
    role: "IT Project Manager / Researcher",
    skills: ["Project Management", "Agile", "Waterfall", "WBS", "Risk Analysis", "Documentation"],
    problem: "Lack of structured planning in small-scale IT projects often leads to scope creep and budget overruns.",
    outcome: "A detailed 80+ page project plan including WBS, risk mitigation strategies, and budget costing.",
    learning: "Deepened understanding of SDLC integration between Agile and Waterfall methodologies."
  },
  {
    id: "nepse-analysis",
    title: "NEPSE Non-Life Insurance Sector Analysis",
    category: "Data Analysis / Research",
    description: "Data-driven research analyzing five years of NEPSE Non-Life Insurance sector data.",
    role: "Data Analyst / Researcher",
    skills: ["Data Analysis", "Research", "Financial Markets", "Pattern Identification", "Reporting"],
    problem: "Retail investors in Nepal lacks clear seasonal data insights for the non-life insurance sector.",
    outcome: "Identified July Effect and liquidity contraction trends, providing actionable insights for market entry.",
    learning: "Enhanced ability to extract macro-economic narratives from raw financial data.",
    link: "https://medium.com/@subedisushant781/data-driven-insights-into-nepses-non-life-insurance-sector-decoding-seasonal-cycles-and-strategic-962fdf65a810"
  },
  {
    id: "elevate-workforce",
    title: "Elevate Workforce Solutions",
    category: "Job Portal / Business System",
    description: "Nepal-focused employment agency job portal with comprehensive job listing and application management.",
    role: "Business Analyst / Developer",
    skills: ["Requirement Analysis", "Database Design", "React", ".NET", "MySQL", "Dashboard Design"],
    problem: "Connecting local job seekers with employment agencies through a streamlined, trust-based interface.",
    outcome: "Collaborative portal reducing recruitment cycle time for agency staff.",
    learning: "Translating agency business processes into digital dashboard workflows."
  }
];

export const skillsGroups = [
  {
    title: "Business Analysis",
    skills: ["Requirement Gathering", "Use Case Writing", "Gap Analysis", "Process Mapping", "Stakeholder Communication", "Feasibility Study", "Business Documentation"]
  },
  {
    title: "Project Management",
    skills: ["SDLC", "Agile", "Waterfall", "Project Planning", "Risk Management", "WBS", "Timeline Planning", "Scope Management", "Cost Estimation"]
  },
  {
    title: "Technical Skills",
    skills: ["HTML", "CSS", "JavaScript", "React", "PHP", "MySQL", "SQL", "PostgreSQL", "Database Design", "GitHub", "VS Code"]
  },
  {
    title: "Documentation & Tools",
    skills: ["MS Word", "MS Excel", "MS PowerPoint", "Notion", "Trello", "Jira", "Figma", "Canva", "Reports", "Presentations"]
  },
  {
    title: "Professional Skills",
    skills: ["Communication", "Problem-Solving", "Team Collaboration", "Critical Thinking", "Presentation", "Research", "Adaptability"]
  }
];

export const experience = [
  {
    title: "Founder & CEO",
    organization: "UdyamFlow",
    period: "2026 - Present",
    description: "Leading the development of a SaaS ecosystem for the Nepali market. Responsible for product vision, requirement analysis, and strategic growth."
  },
  {
    title: "IT Student",
    organization: "ISMT College",
    period: "2024 - Present",
    description: "Pursuing B.Sc (Hons) Computer Systems Engineering. Focus on software development, project planning, and business process support."
  }
];

export const education = {
  university: "Bachelor of Science (Hons) Computer Systems Engineering / IT",
  college: "ISMT College",
  period: "2024 – 2027",
  description: "Currently pursuing an IT-focused degree covering software development, database management, networking, security, digital forensics, professional practice, project planning, and business process support.",
  highSchool: {
    title: "+2 Management with Computer Science",
    institution: "NEB Completed"
  }
};

export const blogs = [
  {
    id: "ba-bridge",
    title: "How Business Analysts Bridge Business and Technology",
    excerpt: "Exploring the critical role of BA's in modern IT projects and how they translate needs into reality.",
    date: "2024-03-15",
    coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
    content: `
      <p>The role of a Business Analyst (BA) is often described as the 'bridge' between business problems and technological solutions. But what does that actually mean in today's fast-paced IT environment? As someone navigating the intersection of Computer Systems Engineering and Business Analysis, I've seen firsthand how crucial this role is for project success.</p>
      
      <div class="my-8 rounded-2xl overflow-hidden border border-white/10 glass-card">
        <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2670&auto=format&fit=crop" alt="Collaboration" class="w-full h-auto" />
      </div>

      <h2>1. The Language Translation</h2>
      <p>Stakeholders speak the language of business: ROI, efficiency, market share, and pain points. Developers speak the language of technology: APIs, latency, technical debt, and scalability. The BA must be bilingual. We transform a vague request like "we want our customers to feel happy" into a functional requirement like "the user profile page must load in under 2 seconds and provide a personalized recommendation engine based on past purchases."</p>
      
      <h2>2. Requirement Elicitation vs. Implementation</h2>
      <p>Requirement gathering is just the beginning. The real work is in 'elicitation'—digging deep to find out what the user *really* needs, not just what they say they want. This involves techniques like stakeholder interviews, workshops, and process mapping. A well-documented requirement saves hundreds of development hours that would otherwise be spent on features that don't solve the core problem.</p>
      
      <h2>3. Risk Mitigation</h2>
      <p>BAs are also risk managers. By conducting feasibility studies and gap analyses early in the project lifecycle, we identify potential roadblocks before a single line of code is written. This foresight is what separates projects that finish on time from those that drift into scope-creep territory.</p>
      
      <p>In conclusion, being a BA isn't just about documentation; it's about empathy, logic, and the ability to see the 'big picture' without losing sight of the technical details. As I continue building UdyamFlow, these skills are the foundation of every strategic decision I make.</p>
    `
  },
  {
    id: "next-gen-planning",
    title: "Planning NextGen IT: A Deep Dive into Structured Documentation",
    excerpt: "What goes into an 80-page project plan? Lessons from my project coordination experience.",
    date: "2024-02-28",
    coverImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2670&auto=format&fit=crop",
    content: `
      <p>Planning for NextGen IT Solutions was one of my most intensive academic challenges. It wasn't just about 'finishing a project'; it was about mastering the art of documentation and systematic planning.</p>
      
      <div class="my-8 rounded-2xl overflow-hidden border border-white/10 glass-card">
        <img src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=2670&auto=format&fit=crop" alt="Planning" class="w-full h-auto" />
      </div>

      <h2>The Anatomy of a Project Plan</h2>
      <p>A detailed project plan is like a blueprint for a skyscraper. If you skip the foundation, the whole thing collapses. For NextGen IT, we covered:</p>
      <ul>
        <li><strong>Work Breakdown Structure (WBS):</strong> Breaking down the entire project into manageable tasks.</li>
        <li><strong>Risk Mitigation:</strong> Identifying what could go wrong (server failures, scope creep, resource scarcity) and creating Plan Bs.</li>
        <li><strong>Budget Costing:</strong> Understanding that every developer hour and every software license has a price tag.</li>
      </ul>
      
      <h2>Agile vs. Waterfall: The Hybrid Approach</h2>
      <p>One of the key learnings was how to integrate Agile's flexibility with Waterfall's structure. While the overall project followed a phased approach, individual development cycles utilized sprints. This hybrid methodology ensured that we stayed on track while remaining adaptable to feedback.</p>
      
      <p>Documentation is often seen as 'overhead,' but I believe it's an investment. The 80+ pages we produced for NextGen IT served as a single source of truth that kept stakeholders and developers aligned throughout the project lifecycle.</p>
    `
  },
  {
    id: "nepse-insights",
    title: "Data-Driven Insights from NEPSE Non-Life Insurance Sector",
    excerpt: "Analyzing seasonality and market cycles in the Nepali stock market.",
    date: "2024-01-10",
    coverImage: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=2670&auto=format&fit=crop",
    content: `
      <p>The Nepali stock market (NEPSE) is often driven by sentiment, but data tells a more objective story. My analysis of five years of data from the Non-Life Insurance sector revealed fascinating patterns that retail investors often overlook.</p>
      
      <div class="my-8 rounded-2xl overflow-hidden border border-white/10 glass-card">
        <img src="https://images.unsplash.com/photo-1611095777215-8473e4836e35?q=80&w=2670&auto=format&fit=crop" alt="Data Analysis" class="w-full h-auto" />
        <p class="text-[10px] text-center py-2 text-slate-500 uppercase tracking-widest italic">Analyzing five years of historical data reveals hidden market cycles.</p>
      </div>

      <h2>The July Effect</h2>
      <p>One of the most significant findings was what I've termed the 'July Effect.' Historically, the end of the fiscal year in Nepal brings unique liquidity dynamics to the market. Non-Life Insurance stocks tend to show predictable volatility during this period as companies prepare their annual reports and dividend declarations become a primary focus.</p>
      
      <div class="my-8 rounded-2xl overflow-hidden border border-white/10 glass-card">
        <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2670&auto=format&fit=crop" alt="Trading Screen" class="w-full h-auto" />
      </div>

      <h2>Liquidity and Market Volatility</h2>
      <p>By mapping out transaction volumes against price movements, we identified a clear correlation between interest rates and non-life insurance stock performance. This sector acts as a 'canary in the coal mine' for broader market liquidity trends.</p>
      
      <p>For research-based investors, moving from hearsay to data-driven decision-making is the only way to ensure long-term success. You can read the full, detailed analysis on my Medium article linked in the projects section.</p>
    `
  }
];
