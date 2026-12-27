export enum AppView {
  HOME = 'home',
  EMERGENCY = 'emergency',
  GUIDES = 'guides',
  HEAT = 'heat',
  EDUCATION = 'education',
  QUIZ = 'quiz',
  REFERENCES = 'references',
  PROJECT = 'project',
  QR_SHARE = 'qr_share',
}

export type EmergencyId =
  | 'heat'
  | 'hypothermia'
  | 'bleeding'
  | 'burn'
  | 'sprain_fracture'
  | 'fainting'
  | 'cardiac_arrest';

export type SeverityLevel = 'critical' | 'high' | 'moderate';

export interface ReferenceItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  scope: string;
  url: string;
  note?: string;
}

export interface GuideStep {
  stepNumber: number;
  action: string;
  detail: string;
  critical?: boolean;
}

export interface EmergencyGuide {
  id: EmergencyId;
  title: string;
  shortTitle: string;
  severity: SeverityLevel;
  severityLabel: string;
  summary: string;
  call119First: boolean;
  symptoms: string[];
  dangerWarning: string;
  steps: GuideStep[];
  doNot: string[];
  callMedicWhen: string[];
  transferWhen: string[];
  sourceIds: string[];
  imagePath?: string;
  imageAlt?: string;
  hasHeatQuickLink?: boolean;
  hasCprMetronome?: boolean;
}

export type HeatSubTab = 'checker' | 'emergency' | 'prevention';

export interface EducationCard {
  heading: string;
  keyMessage: string;
  points: string[];
  caution?: string;
}

export type DiagramType =
  | 'cooling_points'
  | 'cpr_chest'
  | 'rice_principle'
  | 'report_flow'
  | 'survival_chain'
  | 'hydration_plan';

export interface EducationTopic {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  diagram: DiagramType;
  cards: EducationCard[];
  sourceIds: string[];
}

export type QuizCategory = 'all' | 'heat_cold' | 'trauma_burn' | 'cardiac_faint';

export interface QuizQuestion {
  id: string;
  category: Exclude<QuizCategory, 'all'>;
  categoryLabel: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  correctAction: string;
  sourceId: string;
}

export interface SavedSelfCheck {
  checkedAt: string;
  riskLevel: 'normal' | 'caution' | 'warning' | 'critical';
  riskLabel: string;
}

export interface SavedQuizBest {
  score: number;
  total: number;
  date: string;
}
