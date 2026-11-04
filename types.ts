export type SectionId = 
  | 'hero'
  | 'comparison'
  | 'stakeholders'
  | 'pillars'
  | 'roadmap'
  | 'assessment'
  | 'roi'
  | 'myths'
  | 'contact';

export interface StakeholderPersona {
  id: 'qa' | 'it' | 'owner' | 'validation';
  role: string;
  badge: string;
  avatarIcon: string;
  coreFear: string;
  keyFrustration: string;
  changeBenefit: string;
  breakthroughStrategy: string;
  quote: string;
}

export interface ComparisonDimension {
  category: string;
  paperDriven: {
    title: string;
    description: string;
    effort: string;
    risk: 'High' | 'Critical' | 'Medium';
  };
  dataDriven: {
    title: string;
    description: string;
    effort: string;
    benefit: string;
  };
}

export interface TransformationPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  iconName: string;
  shiftFrom: string;
  shiftTo: string;
  keyPractices: string[];
  gampReference: string;
}

export interface RoadmapPhase {
  phase: number;
  adkarStage: string;
  title: string;
  duration: string;
  objective: string;
  keyDeliverables: string[];
  pitfallsToAvoid: string[];
  milestone: string;
}

export interface AssessmentQuestion {
  id: number;
  category: string;
  question: string;
  hint: string;
  options: {
    label: string;
    points: number; // 1 = Paper, 2 = Hybrid, 3 = Data-driven
    explanation: string;
  }[];
}

export interface AssessmentResult {
  score: number;
  maxScore: number;
  tier: 'Paper Bound' | 'Hybrid Digital' | 'Data-Driven Leader';
  summary: string;
  risks: string[];
  nextSteps: string[];
}

export interface RegulatoryMyth {
  myth: string;
  reality: string;
  authoritySource: string;
  quotation: string;
}
