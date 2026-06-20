export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  github: string;
  demo: string;
  tags: string[];
  features: string[];
  challenges: string[];
  benefits: string[];
  hasImage: boolean;
  demoStatus?: "live" | "private" | "not-live";
  codeStatus?: "public" | "private";
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "giant-bd-erp",
    title: "Giant BD ERP",
    description: "Enterprise Resource Planning (ERP) system designed to manage business operations efficiently for a large-scale footwear manufacturer.",
    fullDescription: "Developed for a footwear manufacturing organization to centralize and streamline production, planning, inventory, sales, and operational processes across multiple departments, solving problems like tracking delays and resource inefficiencies.",
    image: "/projects/giant-bd.png",
    github: "#",
    demo: "#",
    tags: ["Next.js", "NestJS", "PostgreSQL", "REST APIs", "TypeScript"],
    features: [
      "Developed ERP modules supporting production planning, inventory management, and operational workflows.",
      "Integrated frontend interfaces with RESTful backend services.",
      "Implemented business features to improve efficiency and reduce manual processes.",
      "Enhanced usability for factory operators, managers, and administrative teams.",
      "Collaborated within an Agile development team to deliver enterprise-grade solutions."
    ],
    challenges: [
      "Integrating multiple complex manufacturing departments into one cohesive system",
      "Ensuring real-time synchronization between production stages and inventory",
      "Designing a user-friendly interface for non-technical factory staff"
    ],
    benefits: [
      "Centralized data management across all departments",
      "Improved operational efficiency and coordination",
      "Better inventory control and stock accuracy"
    ],
    hasImage: true,
    demoStatus: "private",
    codeStatus: "private",
    featured: true
  },
  {
    id: "dbl-group-corporate",
    title: "DBL Group Corporate Platform",
    description: "Enterprise CMS and corporate portal developed for a leading industrial conglomerate in Bangladesh.",
    fullDescription: "Developed a modern corporate website and content management platform for one of Bangladesh's leading industrial conglomerates, DBL Group, enabling dynamic content management and reusable page-building functionality.",
    image: "/projects/DBL.png",
    github: "#",
    demo: "#",
    tags: ["Next.js", "React.js", "Node.js", "CMS Architecture"],
    features: [
      "Built dynamic CMS functionality using modern React-based architecture.",
      "Developed reusable content blocks and flexible page-building capabilities.",
      "Implemented scalable frontend components for multiple business units.",
      "Improved content management workflows without relying on traditional CMS platforms."
    ],
    challenges: [
      "Structuring a highly dynamic React application supporting non-technical content editors",
      "Designing reusable components that adhere strictly to DBL Group corporate styling guidelines",
      "Ensuring high SEO visibility and loading speeds for a large conglomerate site"
    ],
    benefits: [
      "Highly flexible page creation and management interface",
      "Reduced reliance on traditional heavy CMS platforms",
      "Increased digital visibility for multiple business branches"
    ],
    hasImage: true,
    demoStatus: "private",
    codeStatus: "private",
    featured: true
  },
  {
    id: "orion-textiles-corporate",
    title: "Orion Knit Textiles Platform",
    description: "Scalable corporate website and content management system for Orion Knit Textiles.",
    fullDescription: "Developed a scalable corporate platform enabling dynamic content management and digital representation of textile and garment business operations for Orion Knit Textiles.",
    image: "",
    github: "#",
    demo: "#",
    tags: ["Next.js", "React.js", "Node.js", "CMS Architecture"],
    features: [
      "Built responsive frontend interfaces and reusable components.",
      "Implemented content-driven page management functionality.",
      "Integrated backend-managed content workflows.",
      "Improved website maintainability and user experience."
    ],
    challenges: [
      "Ensuring full responsiveness across all display orientations and devices",
      "Structuring content workflows for smooth asset presentation"
    ],
    benefits: [
      "Enhanced digital representation of garment production abilities",
      "Improved site loading performance and user interaction"
    ],
    hasImage: false,
    demoStatus: "private",
    codeStatus: "private",
    featured: true
  },
  {
    id: "ziska-pharma-verification",
    title: "Ziska Pharma Verification System",
    description: "Pharmaceutical product verification platform enhanced with automated certificate generation.",
    fullDescription: "Enhanced an existing pharmaceutical product verification system by implementing automated certificate generation for verified products, improving verification security and speed.",
    image: "",
    github: "#",
    demo: "#",
    tags: ["Next.js", "React.js", "PHP", "Backend Integration"],
    features: [
      "Developed certificate generation functionality integrated with existing verification workflows.",
      "Extended platform capabilities using existing APIs and backend services.",
      "Improved verification processes for distributors and international partners.",
      "Automated documentation generation following successful product validation."
    ],
    challenges: [
      "Integrating automated PDF/certificate generation with legacy backend APIs securely",
      "Ensuring tamper-proof document details and cryptographic authenticity verification"
    ],
    benefits: [
      "Automated paperwork reduces manual administration workload",
      "Immediate verification documentation boosts distributor trust"
    ],
    hasImage: false,
    demoStatus: "private",
    codeStatus: "private",
    featured: true
  },
  {
    id: "ziska-verification-app",
    title: "Ziska Verification Mobile App",
    description: "Cross-platform mobile application for secure pharmaceutical product verification (Ongoing).",
    fullDescription: "Developing a Flutter-based mobile application that allows distributors and partners to verify pharmaceutical products securely using the existing verification infrastructure.",
    image: "",
    github: "#",
    demo: "#",
    tags: ["Flutter", "Dart", "REST APIs", "Firebase"],
    features: [
      "Developing a cross-platform Flutter application.",
      "Integrating secure verification APIs.",
      "Implementing product authentication and validation workflows.",
      "Building an intuitive and reliable user experience for global partners."
    ],
    challenges: [
      "Ensuring cryptographic verification calls are securely authenticated from mobile endpoints",
      "Providing a fast, offline-resilient UI for fields with poor internet connectivity"
    ],
    benefits: [
      "On-the-go verification for global partners",
      "Reduces counterfeit risk directly at distribution nodes"
    ],
    hasImage: false,
    demoStatus: "not-live",
    codeStatus: "private",
    featured: true
  },
  {
    id: "malamal",
    title: "MalaMal B2B ERP",
    description: "Flutter-based B2B wholesale mobile application featuring role-based access control and inventory tracking.",
    fullDescription: "Designed and developed Malamal, a Flutter-based B2B ERP application featuring role-based access control, inventory management, authentication systems, and business workflow automation.",
    image: "/projects/MalaMal.jpeg",
    github: "#",
    demo: "#",
    tags: ["Flutter", "Dart", "Firebase", "Supabase", "MongoDB"],
    features: [
      "Developed a B2B wholesale mobile application in Flutter.",
      "Implemented custom role-based access control and secure authentication.",
      "Built inventory management and real-time database synchronization.",
      "Automated B2B transactions and supplier-buyer communication channels."
    ],
    challenges: [
      "Managing complex state and real-time database synchronization across multiple roles",
      "Ensuring secure transactions and database permissions at Row Level Security"
    ],
    benefits: [
      "Automates B2B transaction records and inventory calculations",
      "Improves transaction transparency between wholesale suppliers and retailers"
    ],
    hasImage: true,
    demoStatus: "private",
    codeStatus: "private",
    featured: true
  },
  {
    id: "itm-connect",
    title: "ITM Connect",
    description: "Flutter platform centralizing routines, schedules, contacts, and notices for the DIU ITM department.",
    fullDescription: "Built ITM Connect, a centralized mobile platform for Daffodil International University's Information Technology & Management department, providing schedules, notices, faculty information, and departmental resources in a single application.",
    image: "/projects/ITM_Connect.jpeg",
    github: "#",
    demo: "#",
    tags: ["Flutter", "Dart", "Firebase", "Relational Databases"],
    features: [
      "Centralized institutional routine, exam schedules, and department notices.",
      "Developed teacher directories and direct feedback channels.",
      "Built multi-screen navigation and smooth animations in Flutter.",
      "Implemented backend services for notice board updates."
    ],
    challenges: [
      "Structuring class routines and calendar views dynamically to handle changes",
      "Ensuring lightweight performance on low-end mobile devices used by students"
    ],
    benefits: [
      "Drastically reduces reliance on physical printouts or multiple platforms for schedules",
      "Improves student engagement and timely awareness of notifications"
    ],
    hasImage: true,
    demoStatus: "private",
    codeStatus: "private",
    featured: true
  }
];
