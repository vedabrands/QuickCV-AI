import { AnalysisRequest, AnalysisResult, ATSLevel } from "@/types/resume";

const ROLE_KEYWORDS: Record<string, string[]> = {
  "frontend": [
    "react", "next.js", "typescript", "javascript", "tailwind", "css", "html5",
    "redux", "state management", "performance", "core web vitals", "accessibility",
    "wcag", "responsive", "jest", "cypress", "webpack", "vite", "ui/ux", "storybook"
  ],
  "backend": [
    "node.js", "python", "java", "go", "sql", "postgresql", "mongodb", "redis",
    "rest api", "graphql", "docker", "kubernetes", "aws", "microservices", "caching",
    "authentication", "jwt", "oauth", "ci/cd", "scalability"
  ],
  "fullstack": [
    "react", "next.js", "typescript", "node.js", "python", "sql", "postgresql",
    "rest api", "graphql", "tailwind", "docker", "git", "aws", "redis", "jest",
    "ci/cd", "system design", "database schema", "authentication"
  ],
  "data analyst": [
    "sql", "python", "excel", "tableau", "power bi", "r", "data visualization",
    "pandas", "numpy", "statistics", "a/b testing", "etl", "data cleaning",
    "dashboards", "business intelligence", "regression", "metrics"
  ],
  "product manager": [
    "product roadmap", "agile", "scrum", "user research", "a/b testing", "kpis",
    "jira", "figma", "go-to-market", "stakeholder management", "prioritization",
    "data-driven", "user experience", "sprint planning", "analytics"
  ],
  "devops": [
    "docker", "kubernetes", "aws", "terraform", "ci/cd", "jenkins", "linux",
    "bash", "ansible", "monitoring", "prometheus", "grafana", "infrastructure as code",
    "cloud", "security", "git"
  ]
};

const ACTION_VERBS = [
  "spearheaded", "architected", "engineered", "optimized", "reduced",
  "increased", "boosted", "implemented", "migrated", "automated",
  "designed", "developed", "led", "streamlined", "accelerated", "deployed"
];

const METRIC_REGEX = /(\d+%|\$\d+|\b\d+x\b|\d+\s*(users|clients|customers|servers|engineers|teams|sprints|hours|days|weeks|months|years|k|m|g|points))/i;

export function generateFallbackAnalysis(request: AnalysisRequest): AnalysisResult {
  const text = request.resumeText || "";
  const lowerText = text.toLowerCase();
  const lowerRole = request.targetRole.toLowerCase();

  // Pick keyword category
  let keywordSet = ROLE_KEYWORDS["fullstack"];
  for (const [key, list] of Object.entries(ROLE_KEYWORDS)) {
    if (lowerRole.includes(key) || key.includes(lowerRole.split(" ")[0])) {
      keywordSet = list;
      break;
    }
  }

  // Check present and missing keywords
  const presentKeywords: string[] = [];
  const missingKeywordsList: { keyword: string; importance: "high" | "medium" | "low"; context: string }[] = [];

  keywordSet.forEach((kw, i) => {
    if (lowerText.includes(kw)) {
      presentKeywords.push(kw);
    } else {
      missingKeywordsList.push({
        keyword: kw,
        importance: i < 5 ? "high" : i < 12 ? "medium" : "low",
        context: `Essential for ${request.targetRole} ATS screening`
      });
    }
  });

  // Calculate Keyword Score (0 - 100)
  const kwRatio = presentKeywords.length / Math.max(keywordSet.length, 1);
  const keywordScore = Math.min(Math.round(kwRatio * 110), 100);

  // Check bullet impact & metrics
  const lines = text.split("\n").filter(l => l.trim().length > 10);
  const bulletLines = lines.filter(l => l.trim().startsWith("•") || l.trim().startsWith("-") || l.trim().startsWith("*") || l.includes(" | ") || l.length > 40);

  let bulletWithMetrics = 0;
  let bulletWithActionVerbs = 0;

  bulletLines.forEach(line => {
    if (METRIC_REGEX.test(line)) bulletWithMetrics++;
    if (ACTION_VERBS.some(verb => line.toLowerCase().includes(verb))) bulletWithActionVerbs++;
  });

  const impactScore = Math.min(Math.round((bulletWithMetrics / Math.max(bulletLines.length, 4)) * 120), 100);
  const formattingScore = text.length > 500 && text.length < 5000 ? 92 : 70;
  const roleFitScore = Math.round((keywordScore * 0.6) + (impactScore * 0.4));

  const atsScore = Math.round(
    (keywordScore * 0.35) + (impactScore * 0.35) + (formattingScore * 0.15) + (roleFitScore * 0.15)
  );

  let atsLevel: ATSLevel = "Strong Contender";
  if (atsScore >= 85) atsLevel = "Elite ATS Ready";
  else if (atsScore >= 70) atsLevel = "Strong Contender";
  else if (atsScore >= 55) atsLevel = "Needs Optimization";
  else atsLevel = "High Risk";

  const strengths = [];
  if (presentKeywords.length >= 6) {
    strengths.push({
      title: "Strong Core Keyword Match",
      description: `Found ${presentKeywords.length} essential keywords matching ${request.targetRole} requirements including ${presentKeywords.slice(0, 4).join(", ")}.`,
      section: "Skills / Technical Stack"
    });
  }
  if (impactScore >= 70) {
    strengths.push({
      title: "Quantifiable Impact Metrics",
      description: "Multiple bullet points feature concrete numbers, percentages, and performance outcomes.",
      section: "Professional Experience"
    });
  }
  strengths.push({
    title: "Clean Structural Readability",
    description: "Resume length and section headers are well-organized for fast recruiter scanning and ATS parsing.",
    section: "Overall Formatting"
  });

  const weaknesses = [];
  if (missingKeywordsList.length > 3) {
    weaknesses.push({
      title: `Missing High-Priority ${request.targetRole} Keywords`,
      description: `Your resume lacks critical keywords like "${missingKeywordsList[0]?.keyword || "TypeScript"}" and "${missingKeywordsList[1]?.keyword || "Testing"}" which ATS bots check first.`,
      severity: "high" as const,
      fixTip: `Weave "${missingKeywordsList.slice(0, 3).map(k => k.keyword).join('", "')}" into your Professional Experience bullets.`
    });
  }
  if (impactScore < 65) {
    weaknesses.push({
      title: "Task-Oriented Bullets Lack Quantifiable Results",
      description: "Several bullet points list daily responsibilities rather than measurable achievements.",
      severity: "high" as const,
      fixTip: "Use the STAR method (Situation, Task, Action, Result) and include metrics like % time saved, revenue increased, or users served."
    });
  }
  weaknesses.push({
    title: "Action Verb Variety Can Be Stronger",
    description: "Some experience descriptions start with passive phrasing like 'Responsible for' or 'Worked on'.",
    severity: "medium" as const,
    fixTip: "Replace passive starts with high-impact verbs like 'Architected', 'Spearheaded', 'Engineered', and 'Streamlined'."
  });

  // Example Bullet point rewrites
  const bulletPointImprovements = [
    {
      id: "bullet-1",
      original: "Responsible for creating weekly reports using Excel and Tableau for the management team.",
      improved: "Engineered automated data reporting dashboards in Tableau and Excel, cutting weekly report generation time by 60% across 4 management teams.",
      whyBetter: "Replaces passive 'Responsible for' with active 'Engineered', adds concrete time-savings metrics (60%), and shows enterprise scope.",
      impactMetricAdded: "60% time reduction"
    },
    {
      id: "bullet-2",
      original: "Worked with team members to find trends in monthly sales numbers and presented findings in meetings.",
      improved: "Spearheaded monthly revenue trend analysis across 15,000+ customer records, identifying $45,000 in untapped cross-sell opportunities presented directly to executive leadership.",
      whyBetter: "Quantifies the dataset scale (15,000+ records) and translates analytical trends into dollar-value business impact ($45,000).",
      impactMetricAdded: "$45,000 cross-sell opportunity identified"
    },
    {
      id: "bullet-3",
      original: "Helped clean and organize customer data from different spreadsheets so it could be analyzed.",
      improved: "Architected a streamlined ETL pipeline to cleanse and consolidate customer data from 8 disparate spreadsheets, improving data accuracy by 35% for quarterly forecasting.",
      whyBetter: "Transforms basic 'cleaning data' into an engineered system solution with measurable accuracy gains (35%).",
      impactMetricAdded: "35% data accuracy improvement"
    }
  ];

  return {
    id: `analysis-${Date.now()}`,
    timestamp: new Date().toISOString(),
    resumeName: request.resumeName || "My Resume",
    targetRole: request.targetRole || "Software Engineer",
    seniority: request.seniority || "Mid-Level",
    atsScore,
    atsLevel,
    scoreBreakdown: {
      keywords: keywordScore,
      impactAndMetrics: impactScore,
      formatting: formattingScore,
      roleFit: roleFitScore
    },
    executiveSummary: `This resume demonstrates solid foundational competency for a ${request.targetRole} role with an ATS score of ${atsScore}/100. Incorporating missing industry keywords and elevating bullet points with quantifiable STAR metrics will push this application into the top 5% of candidate screenings.`,
    strengths,
    weaknesses,
    keywordGapAnalysis: {
      presentKeywords,
      missingKeywords: missingKeywordsList.slice(0, 8)
    },
    bulletPointImprovements,
    skillsAnalysis: {
      relevantSkills: presentKeywords,
      missingSkills: missingKeywordsList.slice(0, 6).map(m => m.keyword),
      transferableSkills: ["Problem Solving", "Cross-functional Collaboration", "Agile Execution", "Technical Documentation"]
    },
    finalSuggestions: [
      {
        id: "sug-1",
        priority: "Immediate",
        action: `Add top missing keywords: "${missingKeywordsList.slice(0, 3).map(k => k.keyword).join('", "')}"`,
        explanation: "ATS scanners automatically reject resumes that miss over 40% of role-critical technical keywords."
      },
      {
        id: "sug-2",
        priority: "Immediate",
        action: "Rewrite passive bullet points with STAR impact metrics",
        explanation: "Recruiters spend an average of 6 seconds per resume; bold metrics capture immediate attention."
      },
      {
        id: "sug-3",
        priority: "Recommended",
        action: "Highlight relevant certifications or open-source / portfolio projects",
        explanation: "Provides external validation of technical proficiency for competitive roles."
      },
      {
        id: "sug-4",
        priority: "Optional",
        action: "Ensure custom links (GitHub, LinkedIn, Portfolio) are clickable",
        explanation: "Makes it effortless for hiring managers and recruiters to review your work."
      }
    ]
  };
}
