export type ATSLevel = "Elite ATS Ready" | "Strong Contender" | "Needs Optimization" | "High Risk";

export interface ScoreBreakdown {
  keywords: number;
  impactAndMetrics: number;
  formatting: number;
  roleFit: number;
}

export interface StrengthItem {
  title: string;
  description: string;
  section: string;
}

export interface WeaknessItem {
  title: string;
  description: string;
  severity: "high" | "medium" | "low";
  fixTip: string;
}

export interface MissingKeyword {
  keyword: string;
  importance: "high" | "medium" | "low";
  context: string;
}

export interface KeywordGapAnalysis {
  presentKeywords: string[];
  missingKeywords: MissingKeyword[];
}

export interface BulletPointImprovement {
  id: string;
  original: string;
  improved: string;
  whyBetter: string;
  impactMetricAdded?: string;
}

export interface SkillsAnalysis {
  relevantSkills: string[];
  missingSkills: string[];
  transferableSkills: string[];
}

export interface FinalSuggestion {
  id: string;
  priority: "Immediate" | "Recommended" | "Optional";
  action: string;
  explanation: string;
  completed?: boolean;
}

export interface AnalysisResult {
  id: string;
  timestamp: string;
  resumeName: string;
  targetRole: string;
  seniority: string;
  atsScore: number;
  atsLevel: ATSLevel;
  scoreBreakdown: ScoreBreakdown;
  executiveSummary: string;
  strengths: StrengthItem[];
  weaknesses: WeaknessItem[];
  keywordGapAnalysis: KeywordGapAnalysis;
  bulletPointImprovements: BulletPointImprovement[];
  skillsAnalysis: SkillsAnalysis;
  finalSuggestions: FinalSuggestion[];
}

export interface AnalysisRequest {
  resumeText: string;
  resumeName: string;
  targetRole: string;
  seniority?: string;
  jobDescription?: string;
}

export interface SampleResume {
  id: string;
  name: string;
  title: string;
  targetRole: string;
  seniority: string;
  scorePreview: number;
  description: string;
  text: string;
}
