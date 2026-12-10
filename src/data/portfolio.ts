import type { PortfolioData } from "@/types/portfolio";
import { siteConfig } from "@/config/site";

/**
 * Centralized portfolio content.
 * Items marked `isPlaceholder: true` contain unconfirmed template entries
 * intended to be replaced with verified personal details.
 */
export const portfolioData: PortfolioData = {
  hero: {
    eyebrow: "Software Engineering Portfolio",
    name: "Muhammad Anis",
    role: "Software Engineering Student | Full-Stack Developer | AI/ML Enthusiast",
    summary:
      "Building clean, maintainable web applications with modern TypeScript and React ecosystems while exploring practical foundations in artificial intelligence and machine learning.",
    primaryCtaLabel: "View Projects",
    primaryCtaHref: "#projects",
    secondaryCtaLabel: "Resume",
    secondaryCtaHref: siteConfig.resume.pageUrl,
    availabilityNote: "Open resume page to preview or download PDF",
    profileImagePlaceholderLabel: "Profile Photo Area",
  },

  about: {
    eyebrow: "About",
    title: "Engineering software with clarity, structure, and curiosity.",
    paragraphs: [
      "I am a Software Engineering student focused on building reliable full-stack web applications and sharpening core computer science fundamentals.",
      "On the web side, I enjoy working with component-driven interfaces, type-safe architectures, and clean backend APIs. Alongside software development, I am actively learning machine learning concepts and applied AI workflows.",
      "[Placeholder paragraph — expand with your personal engineering story, specific areas of focus, and current academic or career goals.]",
    ],
    highlights: [
      { label: "Discipline", value: "Software Engineering" },
      { label: "Primary Focus", value: "Full-Stack Web Development" },
      { label: "Exploration", value: "AI & Machine Learning" },
      { label: "Location", value: "[City, Country — Placeholder]" },
    ],
  },

  skillCategories: [
    {
      title: "Programming Languages",
      description: "Core languages used for coursework, web systems, and scripting.",
      skills: ["TypeScript", "JavaScript", "Python (Learning / Placeholder)", "[Add Language]"],
    },
    {
      title: "Frontend Development",
      description: "Component architecture, responsive UI, and modern styling.",
      skills: ["Next.js (App Router)", "React", "Tailwind CSS", "HTML5 & CSS3"],
    },
    {
      title: "Backend Development",
      description: "Server-side logic, API design, and application architecture.",
      skills: ["Node.js", "RESTful APIs", "[Add Backend Framework]", "[Add Auth / Runtime]"],
    },
    {
      title: "Databases",
      description: "Relational and document data modeling placeholders.",
      skills: ["[PostgreSQL — Placeholder]", "[MongoDB — Placeholder]", "[SQL Fundamentals]"],
    },
    {
      title: "AI / Machine Learning",
      description: "Foundational concepts and tooling being explored.",
      skills: ["[Machine Learning Foundations]", "[Data Analysis — Placeholder]", "[Add ML Library]"],
    },
    {
      title: "Tools & Technologies",
      description: "Version control, developer workflow, and quality tooling.",
      skills: ["Git & GitHub", "ESLint", "VS Code", "[Add Cloud / Dev Tool]"],
    },
  ],

  experiences: [
    {
      role: "[Software Engineering Intern / Role Title]",
      organization: "[Organization / Company Name]",
      location: "[City / Remote]",
      period: "[Month YYYY – Month YYYY]",
      type: "Internship Placeholder",
      summary:
        "Placeholder entry for internship or practical engineering experience. Replace with confirmed responsibilities and outcomes.",
      highlights: [
        "[Placeholder responsibility: Describe a key feature, system, or component you built or maintained.]",
        "[Placeholder responsibility: Summarize collaboration, code quality, or engineering workflow contributions.]",
      ],
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "[Backend / DB]"],
      outcomes: [
        "[Placeholder outcome / project: Add measurable result, shipped module, or key deliverable.]",
      ],
      isPlaceholder: true,
    },
    {
      role: "[Developer / Teaching / Club Role]",
      organization: "[Organization / University Group]",
      location: "[Location]",
      period: "[Month YYYY – Month YYYY]",
      type: "Experience Placeholder",
      summary:
        "Optional second entry for part-time development work, open-source contributions, or technical leadership.",
      highlights: [
        "[Placeholder responsibility: Document technical contributions or mentoring responsibilities.]",
        "[Placeholder responsibility: Note relevant tools, workflows, or deliverables.]",
      ],
      technologies: ["React", "Node.js", "Git", "[Tooling]"],
      outcomes: [
        "[Placeholder outcome / project: Summarize team or project outcome.]",
      ],
      isPlaceholder: true,
    },
  ],

  projects: [
    {
      title: "[Project Title 01]",
      summary:
        "Placeholder project card. Replace with a concise summary explaining the application and key technical decisions.",
      problem:
        "[Placeholder problem: Define the user need or workflow bottleneck addressed.]",
      role: "[Placeholder role: Full-Stack Developer — UI, API & architecture]",
      stack: ["Next.js", "TypeScript", "Tailwind CSS"],
      thumbnailLabel: "Project 01 Thumbnail Placeholder",
      githubUrl: siteConfig.social.github,
      liveUrl: "#",
      status: "Placeholder",
      isPlaceholder: true,
    },
    {
      title: "[Project Title 02]",
      summary:
        "Placeholder project card for a full-stack or backend-oriented application. Add verified project scope and repository links once ready.",
      problem:
        "[Placeholder problem: Describe the data, performance, or integration challenge.]",
      role: "[Placeholder role: Backend / Full-Stack Contributor]",
      stack: ["React", "Node.js", "[Database]"],
      thumbnailLabel: "Project 02 Thumbnail Placeholder",
      githubUrl: siteConfig.social.github,
      liveUrl: "#",
      status: "Placeholder",
      isPlaceholder: true,
    },
    {
      title: "[Project Title 03]",
      summary:
        "Placeholder project card for an AI/ML or engineering tool project. Replace with accurate implementation details and links.",
      problem:
        "[Placeholder problem: Summarize the ML, automation, or analytical task.]",
      role: "[Placeholder role: Developer & ML Experimentation]",
      stack: ["Python", "[ML / Data Stack]", "[Tooling]"],
      thumbnailLabel: "Project 03 Thumbnail Placeholder",
      githubUrl: siteConfig.social.github,
      liveUrl: "#",
      status: "Placeholder",
      isPlaceholder: true,
    },
  ],

  achievements: [
    {
      title: "[Hackathon / Competition Title]",
      issuer: "[Organizer / Institution]",
      date: "[Year]",
      category: "Hackathon",
      role: "[Participant / Team Member — Placeholder]",
      result: "[Placement / Recognition — Placeholder]",
      description:
        "Placeholder for hackathon participation, placement, or technical challenge milestone.",
      linkUrl: "#",
      linkLabel: "Project / Certificate",
      isPlaceholder: true,
    },
    {
      title: "[Scholarship / Academic Award Title]",
      issuer: "[Awarding Body / University]",
      date: "[Year]",
      category: "Award",
      role: "[Recipient — Placeholder]",
      result: "[Award / Distinction — Placeholder]",
      description:
        "Placeholder for merit scholarships, dean's list recognition, or competitive awards.",
      linkUrl: "#",
      linkLabel: "Certificate",
      isPlaceholder: true,
    },
    {
      title: "[Coding Competition / Recognition]",
      issuer: "[Platform / Organization]",
      date: "[Year]",
      category: "Competition",
      role: "[Competitor — Placeholder]",
      result: "[Rank / Milestone — Placeholder]",
      description:
        "Placeholder for algorithmic programming contests or community recognitions.",
      isPlaceholder: true,
    },
  ],

  research: [
    {
      title: "[Academic Research / AI-ML Study Title 01]",
      domain: "[Applied Machine Learning / Software Systems]",
      status: "[In Progress / Year]",
      summary:
        "Placeholder slot for academic research, independent AI/ML experiments, or literature syntheses. Add verified methodology and findings later.",
      tags: ["AI / ML", "[Dataset / Method]", "[Framework]"],
      linkUrl: "#",
      isPlaceholder: true,
    },
    {
      title: "[AI/ML Project or Capstone Exploration 02]",
      domain: "[Natural Language Processing / Computer Vision / Systems]",
      status: "[Planned / Year]",
      summary:
        "Placeholder slot for a second research paper, technical report, or experimental AI/ML study.",
      tags: ["Research", "[Evaluation Metric]", "Python"],
      linkUrl: "#",
      isPlaceholder: true,
    },
  ],

  education: [
    {
      degree: "[Bachelor of Science in Software Engineering]",
      institution: "[University / Institution Name]",
      location: "[City, Country]",
      period: "[YYYY – Expected YYYY]",
      details:
        "Placeholder academic record. Confirm degree title, university name, expected graduation year, and optional GPA or academic standing.",
      coursework: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "Database Systems",
        "Software Engineering Principles",
        "[Add Elective / AI-ML Course]",
      ],
      isPlaceholder: true,
    },
  ],

  certificates: [
    {
      title: "[Certificate Title 01]",
      issuer: "[Issuing Organization]",
      date: "[Month YYYY]",
      credentialLabel: "Verify Credential",
      credentialUrl: "#",
      isPlaceholder: true,
    },
    {
      title: "[Certificate Title 02]",
      issuer: "[Issuing Organization]",
      date: "[Month YYYY]",
      credentialLabel: "Verify Credential",
      credentialUrl: "#",
      isPlaceholder: true,
    },
    {
      title: "[Certificate Title 03]",
      issuer: "[Issuing Organization]",
      date: "[Month YYYY]",
      credentialLabel: "Verify Credential",
      credentialUrl: "#",
      isPlaceholder: true,
    },
  ],

  contact: {
    eyebrow: "Contact",
    title: "Let's connect.",
    description:
      "Open to software engineering internships, collaborative full-stack projects, and AI/ML learning discussions. Update the placeholder email and LinkedIn URL in src/config/site.ts when ready.",
    ctaLabel: "Send an Email",
  },

  resumePage: {
    eyebrow: "Curriculum Vitae",
    title: "Muhammad Anis — Resume",
    description:
      "Preview and download the latest resume PDF. Replace the file at public/resume.pdf or update siteConfig.resume.pdfUrl in src/config/site.ts to publish updates.",
    backLabel: "Back to Portfolio",
    downloadLabel: "Download PDF",
    openInNewTabLabel: "Open PDF in New Tab",
    previewLabel: "Resume PDF Preview",
    missingTitle: "Resume PDF Coming Soon",
    missingDescription:
      "The resume document has not been uploaded yet. Once the final PDF is placed in public/resume.pdf, the inline preview and download button will activate automatically.",
  },
};
