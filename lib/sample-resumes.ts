import { SampleResume } from "@/types/resume";

export const SAMPLE_RESUMES: SampleResume[] = [
  {
    id: "alex-rivera-frontend",
    name: "Alex Rivera",
    title: "Senior Frontend Engineer (Strong Resume)",
    targetRole: "Senior Frontend Developer",
    seniority: "Senior",
    scorePreview: 88,
    description:
      "Well-structured resume with strong React, Next.js, TypeScript keywords and solid impact metrics.",
    text: `
ALEX RIVERA
Senior Frontend Engineer
San Francisco, CA • alex.rivera.dev@email.com • linkedin.com/in/alex-rivera-dev • github.com/alexriveradev

SUMMARY
Results-driven Senior Frontend Engineer with 6+ years of experience architecting high-performance web applications using React, Next.js, and TypeScript. Spearheaded micro-frontend migrations that reduced page load times by 42% and increased user conversion rates by 18%. Skilled in design systems, state management, and mentoring junior engineers.

TECHNICAL SKILLS
• Core: JavaScript (ES6+), TypeScript, HTML5, CSS3/Tailwind CSS
• Frameworks & Libraries: React 19, Next.js 15 (App Router), Redux Toolkit, TanStack Query, Motion
• Testing & Tooling: Jest, Cypress, Playwright, Webpack, Vite, Git, Docker
• Cloud & UI: AWS CloudFront, Vercel, shadcn/ui, Storybook, Web Content Accessibility Guidelines (WCAG AA)

PROFESSIONAL EXPERIENCE
Lead Frontend Engineer | CloudMetric UI — San Francisco, CA (2022 – Present)
• Led the frontend architecture for an enterprise analytics dashboard serving 120,000+ daily active users using Next.js and Tailwind CSS.
• Engineered a custom design system with Storybook and Tailwind, cutting new feature UI development time by 35% across 4 engineering squads.
• Optimized Core Web Vitals (LCP, CLS, INP), improving lighthouse performance scores from 68 to 96 and boosting organic SEO traffic by 24%.
• Mentored 6 junior and mid-level frontend developers through weekly code reviews and architecture workshops.

Frontend Developer | NovaSaaS Inc — San Jose, CA (2019 – 2022)
• Built interactive data visualization widgets using D3.js and Recharts, processing over 50,000 real-time data points without UI lag.
• Migrated legacy AngularJS codebase to React and TypeScript, eliminating 14 priority technical debt bugs and reducing bundle size by 28%.
• Collaborated closely with UI/UX designers in Figma to implement responsive layouts across desktop, tablet, and mobile breakpoints.

EDUCATION
Bachelor of Science in Computer Science
University of California, Berkeley — Graduated Magna Cum Laude (2019)
    `.trim(),
  },
  {
    id: "jordan-taylor-analyst",
    name: "Jordan Taylor",
    title: "Data Analyst (Needs Improvement)",
    targetRole: "Data Analyst",
    seniority: "Junior",
    scorePreview: 64,
    description:
      "Junior resume with good educational background but lacks quantifiable metrics, strong action verbs, and key SQL/Python ATS keywords.",
    text: `
Jordan Taylor
Chicago, IL • jtaylor_analytics@email.com • linkedin.com/in/jtaylor-data

OBJECTIVE
Hardworking Data Analyst looking for a position at a growing tech company where I can use my analytical skills to help teams make good business decisions.

SKILLS
Excel, Data Analysis, SQL basics, Tableau, Microsoft Word, Data Entry, Reporting, Communication, Teamwork, Problem Solving, PowerPoint

EXPERIENCE
Data Analyst Assistant | Midwest Financial Solutions — Chicago, IL (2023 – Present)
• Responsible for creating weekly reports using Excel and Tableau for the management team.
• Helped clean and organize customer data from different spreadsheets so it could be analyzed.
• Worked with team members to find trends in monthly sales numbers and presented findings in meetings.
• Answered ad-hoc questions from marketing managers about customer churn.
• Maintained the quarterly Excel workbook and updated formulas when needed.

Intern | Chicago Logistics Group — Chicago, IL (2022 – 2023)
• Assisted supervisors with data entry and organizing shipping manifests.
• Created charts in Excel to show delivery times.
• Participated in weekly operations meetings and took notes for the department.

EDUCATION
B.A. in Economics
University of Illinois at Chicago — Graduated 2023
    `.trim(),
  },
  {
    id: "samantha-chen-fullstack",
    name: "Samantha Chen",
    title: "Full Stack Product Engineer",
    targetRole: "Full Stack Developer",
    seniority: "Mid-Level",
    scorePreview: 79,
    description:
      "Solid full-stack technical skills in Node.js, Python, and React, but missing some cloud infrastructure keywords and strong STAR bullet formatting.",
    text: `
SAMANTHA CHEN
Full Stack Product Engineer
Seattle, WA • s.chen.code@email.com • github.com/samanthachen-dev

PROFESSIONAL SUMMARY
Full Stack Software Engineer with 3 years of experience building end-to-end web applications. Proficient in Node.js, Python, React, and PostgreSQL. Experienced in agile product squads building customer-facing B2B features.

SKILLS & TECHNOLOGIES
• Languages: JavaScript, TypeScript, Python, SQL, HTML/CSS
• Backend: Node.js, Express, Fastify, Django, REST APIs, GraphQL
• Frontend: React, Redux, Next.js, Tailwind CSS
• Databases & DevOps: PostgreSQL, MongoDB, Redis, Git, GitHub Actions, Linux

WORK HISTORY
Software Engineer II | DevPulse Solutions — Seattle, WA (2022 – Present)
• Developed scalable REST APIs using Node.js and TypeScript for an integrated workflow automation tool.
• Integrated Stripe API for subscription billing, handling recurring payments for over 1,500 customer accounts.
• Improved database query performance in PostgreSQL by adding indexing, which made customer searches faster.
• Implemented automated unit and integration tests using Jest and Supertest.

Junior Software Engineer | CloudScale Labs — Seattle, WA (2021 – 2022)
• Created front-end components for customer account settings using React and CSS modules.
• Wrote Python scripts to automate daily database backups to cloud storage.
• Participated in daily standups and sprint planning sessions with product managers.

EDUCATION
B.S. in Computer Science
University of Washington — Graduated 2021
    `.trim(),
  },
];
