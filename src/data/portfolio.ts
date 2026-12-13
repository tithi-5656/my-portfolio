import type { PortfolioData } from "@/types/portfolio";

/**
 * Single source of truth for all portfolio content.
 *
 * Source: the private CV in /documents/cv.pdf (git-ignored).
 * Rules for editing:
 *  - Only add information that exists in the CV or that you are happy to publish.
 *  - Do not add phone numbers, street addresses or other private details.
 *  - Empty arrays / `null` hide the matching section or element automatically.
 *  - Figures are kept "approximate" exactly as the CV states them.
 */
export const portfolio: PortfolioData = {
  profile: {
    name: "Tithi Das",
    headline: "Senior Fullstack Developer",
    roles: ["Senior Fullstack Developer", "Software Engineer"],
    yearsOfExperience: "9+",
    location: "West Bengal, India",
    relocation: {
      open: true,
      preferences: ["Hyderabad", "Bangalore", "Pune", "Remote"],
    },
    summary:
      "Senior Fullstack Developer with 9+ years of experience designing and delivering scalable, maintainable web applications using JavaScript, React.js, Next.js, PHP, and Laravel. Strong experience in reusable, component-driven UI development, REST API integration, backend architecture, database performance optimization, real-time applications, and end-to-end software delivery. Experienced in translating product requirements into technical solutions, collaborating across teams, reviewing code, and improving application performance.",
    intro:
      "I design and deliver scalable, maintainable web applications end to end: reusable React.js and Next.js interfaces, Laravel and PHP backends, real-time features and well-tuned databases.",
    currentlyExploring: [
      "Python",
      "Artificial Intelligence",
      "AI-assisted development",
      "AI integration in modern web applications",
    ],
  },

  contact: {
    email: "tithi444@gmail.com",
    links: [],
  },

  skills: [
    {
      id: "languages",
      label: "Languages",
      icon: "code",
      items: [
        { name: "JavaScript (ES6+)" },
        { name: "PHP" },
        { name: "Python", learning: true },
      ],
    },
    {
      id: "frontend",
      label: "Frontend",
      icon: "layers",
      items: [
        { name: "React.js" },
        { name: "Next.js" },
        { name: "HTML" },
        { name: "CSS" },
        { name: "Reusable UI components" },
        { name: "Component-based architecture" },
      ],
    },
    {
      id: "backend",
      label: "Backend",
      icon: "server",
      items: [
        { name: "Laravel" },
        { name: "CodeIgniter" },
        { name: "REST APIs" },
        { name: "Microservices" },
      ],
    },
    {
      id: "data",
      label: "Data",
      icon: "database",
      items: [
        { name: "MySQL" },
        { name: "PostgreSQL" },
        { name: "MongoDB" },
        { name: "Database schema design" },
        { name: "Query optimization" },
      ],
    },
    {
      id: "realtime",
      label: "Real-time",
      icon: "radio",
      items: [{ name: "WebSockets" }, { name: "Socket.io" }, { name: "Twilio" }],
    },
    {
      id: "engineering",
      label: "Engineering & DevOps",
      icon: "workflow",
      items: [
        { name: "Software architecture" },
        { name: "Performance optimization" },
        { name: "Scalability" },
        { name: "Git" },
        { name: "Docker" },
        { name: "CI/CD pipelines" },
        { name: "Agile / Scrum" },
      ],
    },
    {
      id: "ai",
      label: "AI",
      icon: "sparkles",
      items: [
        { name: "AI-assisted development" },
        { name: "AI integration concepts" },
        { name: "Artificial Intelligence", learning: true },
      ],
    },
  ],

  experience: [
    {
      id: "remote-programmer",
      title: "Senior Team Developer",
      company: "Remote Programmer Pvt. Ltd.",
      start: "July 2021",
      end: "Present",
      current: true,
      focus:
        "Large-scale web applications across frontend, backend, APIs, databases and real-time functionality.",
      highlights: [
        "Architect and deliver large-scale web applications across frontend, backend, APIs, databases, and real-time functionality.",
        "Build reusable React.js / Next.js UI components and integrate RESTful APIs for maintainable frontend–backend communication.",
        "Improve application and API performance, reducing average response time by approximately 35% through optimization of application logic and critical database queries.",
        "Translate business requirements into technical specifications, reducing revision cycles by approximately 30%.",
        "Work with Git-based collaborative development workflows and contribute to code quality through team-level review and delivery practices.",
        "Collaborate with clients, product stakeholders, and development teams to clarify requirements and deliver features end-to-end.",
      ],
      tags: ["React.js", "Next.js", "REST APIs", "Performance", "Code review"],
    },
    {
      id: "ncr-technosolutions",
      title: "Web Application Developer",
      company: "NCR Technosolutions Pvt. Ltd.",
      start: "June 2019",
      end: "July 2021",
      focus: "Web applications built from the ground up, with ownership of the data layer.",
      highlights: [
        "Built and maintained 2+ web applications from the ground up using PHP and frontend technologies.",
        "Redesigned a core product database schema, reducing query complexity by approximately 30% and improving load performance.",
        "Collaborated with QA on structured testing workflows, contributing to an approximately 50% reduction in post-release defects.",
      ],
      tags: ["PHP", "Schema design", "QA collaboration"],
    },
    {
      id: "techexactly",
      title: "PHP Developer",
      company: "Techexactly",
      start: "Jan 2018",
      end: "June 2019",
      focus: "Ownership across backend logic and database architecture.",
      highlights: [
        "Developed and maintained web applications with ownership across backend logic and database architecture.",
        "Introduced database indexing strategies that reduced average query execution time by approximately 25% across core modules.",
      ],
      tags: ["PHP", "Database indexing"],
    },
    {
      id: "primacy-infotech",
      title: "Web Developer",
      company: "Primacy Infotech Pvt. Ltd.",
      start: "June 2016",
      end: "Dec 2017",
      focus: "Full-cycle client project delivery.",
      highlights: [
        "Delivered full-cycle web application development across client projects using PHP and frontend technologies.",
      ],
      tags: ["PHP", "Frontend"],
    },
  ],

  achievements: [
    {
      id: "api-response",
      value: 35,
      prefix: "~",
      suffix: "%",
      label: "Lower average API response time",
      context: "Optimized application logic and critical database queries.",
      roleId: "remote-programmer",
    },
    {
      id: "revision-cycles",
      value: 30,
      prefix: "~",
      suffix: "%",
      label: "Fewer revision cycles",
      context: "Turned business requirements into clear technical specifications.",
      roleId: "remote-programmer",
    },
    {
      id: "post-release-defects",
      value: 50,
      prefix: "~",
      suffix: "%",
      label: "Fewer post-release defects",
      context: "Set up structured testing workflows together with QA.",
      roleId: "ncr-technosolutions",
    },
    {
      id: "query-complexity",
      value: 30,
      prefix: "~",
      suffix: "%",
      label: "Lower query complexity",
      context: "Redesigned a core product database schema, improving load performance.",
      roleId: "ncr-technosolutions",
    },
    {
      id: "query-execution",
      value: 25,
      prefix: "~",
      suffix: "%",
      label: "Faster average query execution",
      context: "Introduced database indexing strategies across core modules.",
      roleId: "techexactly",
    },
  ],

  projects: [
    {
      id: "meeting-cobrowsing",
      title: "Seamless Meeting & Co-Browsing Platform",
      category: "Real-time collaboration",
      icon: "video",
      summary:
        "A real-time video meeting and co-browsing platform supporting concurrent multi-user sessions with sub-second latency.",
      stack: ["Next.js", "MongoDB", "Socket.io", "Twilio"],
      contributions: [
        "Built a real-time video meeting and co-browsing platform supporting concurrent multi-user sessions with sub-second latency.",
        "Implemented host-controlled session flows and secure participant management for reliable collaboration.",
      ],
    },
    {
      id: "business-management",
      title: "Business Management System",
      category: "Multi-service platform",
      icon: "dashboard",
      summary:
        "A multi-microservice platform covering HR, project management and desktop monitoring.",
      stack: ["Laravel", "React.js", "Next.js", "Electron.js", "PostgreSQL"],
      contributions: [
        "Delivered a multi-microservice platform covering HR, project management, and desktop monitoring.",
        "Built employee activity monitoring and connectivity-check capabilities and an administrative reporting dashboard for management.",
      ],
    },
    {
      id: "parcel-delivery",
      title: "Parcel Delivery Application",
      category: "International logistics",
      icon: "package",
      summary:
        "An international parcel forwarding platform providing UK-based addresses to customers in multiple countries.",
      stack: ["Laravel", "MySQL"],
      contributions: [
        "Built an international parcel forwarding platform providing UK-based addresses to customers in multiple countries.",
        "Implemented backend functionality and APIs supporting the parcel-forwarding workflow.",
      ],
    },
    {
      id: "food-delivery",
      title: "Food Delivery Application",
      category: "On-demand ordering",
      icon: "utensils",
      summary:
        "An administration dashboard and RESTful APIs connecting customers with local restaurants.",
      stack: ["Laravel", "MySQL"],
      contributions: [
        "Built an administration dashboard and RESTful APIs for restaurant listings and order management.",
        "Implemented the connection layer between customers and local restaurants, including order placement and status tracking.",
      ],
    },
  ],

  /**
   * High-level views assembled only from the components and technologies the
   * CV names for each project. They are simplified on purpose and make no
   * claims about infrastructure, scale or vendors beyond what the CV states.
   */
  architecture: [
    {
      id: "arch-meeting",
      projectId: "meeting-cobrowsing",
      title: "Meeting & Co-Browsing Platform",
      description:
        "Concurrent multi-user sessions with host-controlled flows, real-time co-browsing and video.",
      layers: [
        {
          id: "clients",
          label: "Participants",
          nodes: [
            { id: "host", label: "Host", icon: "shield", note: "Controls the session flow" },
            { id: "guests", label: "Participants", icon: "users", note: "Managed, secure access" },
          ],
        },
        {
          id: "app",
          label: "Application",
          nodes: [
            {
              id: "next",
              label: "Web app",
              tech: "Next.js",
              icon: "layers",
              note: "Meeting UI and co-browsing views",
            },
          ],
        },
        {
          id: "realtime",
          label: "Real-time",
          nodes: [
            {
              id: "socket",
              label: "Session events",
              tech: "Socket.io",
              icon: "radio",
              note: "Sub-second sync across participants",
            },
            { id: "twilio", label: "Video", tech: "Twilio", icon: "video", note: "Meeting media" },
          ],
        },
        {
          id: "data",
          label: "Data",
          nodes: [
            {
              id: "mongo",
              label: "Session data",
              tech: "MongoDB",
              icon: "database",
              note: "Sessions and participants",
            },
          ],
        },
      ],
      flows: [
        "Host and participants join through the Next.js web app.",
        "Session and co-browsing events stay in sync over Socket.io; video runs through Twilio.",
        "Session and participant state is stored in MongoDB.",
      ],
    },
    {
      id: "arch-business",
      projectId: "business-management",
      title: "Business Management System",
      description:
        "Separate services for HR, project management and desktop monitoring behind web and desktop clients.",
      layers: [
        {
          id: "clients",
          label: "Clients",
          nodes: [
            {
              id: "web",
              label: "Web & admin dashboard",
              tech: "React.js · Next.js",
              icon: "dashboard",
              note: "Reporting for management",
            },
            {
              id: "desktop",
              label: "Desktop app",
              tech: "Electron.js",
              icon: "monitor",
              note: "Activity and connectivity checks",
            },
          ],
        },
        {
          id: "services",
          label: "Microservices",
          nodes: [
            { id: "hr", label: "HR", tech: "Laravel", icon: "users" },
            { id: "pm", label: "Project management", tech: "Laravel", icon: "target" },
            { id: "monitor", label: "Desktop monitoring", tech: "Laravel", icon: "gauge" },
          ],
        },
        {
          id: "data",
          label: "Data",
          nodes: [{ id: "pg", label: "Relational data", tech: "PostgreSQL", icon: "database" }],
        },
      ],
      flows: [
        "Web and Electron.js desktop clients talk to the Laravel services.",
        "Each service covers one domain: HR, project management or desktop monitoring.",
        "Services store their data in PostgreSQL; the admin dashboard reports on it.",
      ],
    },
  ],

  principles: [
    {
      id: "components",
      title: "Reusable, component-driven UI",
      icon: "layers",
      body: "React.js and Next.js interfaces built from reusable components, so features stay consistent and maintainable.",
    },
    {
      id: "contracts",
      title: "Clear API boundaries",
      icon: "network",
      body: "RESTful APIs and microservices that keep frontend–backend communication predictable.",
    },
    {
      id: "data",
      title: "Data layer first",
      icon: "database",
      body: "Schema design, indexing and query optimization treated as core performance work, not an afterthought.",
    },
    {
      id: "realtime",
      title: "Real-time when it matters",
      icon: "radio",
      body: "WebSockets, Socket.io and Twilio for sessions where many users need to stay in sync.",
    },
    {
      id: "spec",
      title: "Requirements → specification",
      icon: "target",
      body: "Business requirements translated into technical specifications before building, to cut revision cycles.",
    },
    {
      id: "delivery",
      title: "Reviewed, collaborative delivery",
      icon: "git",
      body: "Git-based workflows, team-level code review and structured testing with QA, in Agile/Scrum teams.",
    },
  ],

  education: [
    {
      id: "btech",
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Dream Institute of Technology",
      university: "WBUT",
      year: "2014",
      grade: "DGPA 7.63",
    },
  ],

  // The CV lists no certifications. Add entries here to show the section.
  certifications: [],

  additional: [
    "Experienced in Agile/Scrum-based software development and cross-functional collaboration.",
    "Currently expanding knowledge in Python and Artificial Intelligence, with a focus on AI-assisted development and AI integration in modern web applications.",
  ],

  resume: {
    printable: true,
    pdfPath: null,
  },
};
