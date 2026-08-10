export interface ResearchPaper {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  status: 'Accepted' | 'Published' | 'Under Review';
  year: string;
  abstract: string;
  methodology: string;
  keyContributions: string[];
  techStack: string[];
  pdfLink?: string;
  codeLink?: string;
  doi?: string;
  figureDescription: string;
}

export interface ProjectSTAR {
  id: string;
  title: string;
  category: 'quant' | 'graph' | 'ai' | 'event';
  summary: string;
  situation: string;
  task: string;
  action: string;
  result: string;
  metrics: { label: string; value: string }[];
  techStack: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  codeSnippet?: {
    language: string;
    code: string;
    description: string;
  };
}

export interface LeadershipRole {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  highlights: string[];
  metrics: string;
  tags: string[];
}

export interface SkillCategory {
  categoryName: string;
  categoryEn: string;
  description: string;
  skills: {
    name: string;
    level: number; // 0 to 100
    highlight: string;
    icon?: string;
  }[];
}

export interface MetricStat {
  value: string;
  label: string;
  description: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}
