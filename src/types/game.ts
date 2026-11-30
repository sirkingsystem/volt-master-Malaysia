import { Timestamp } from 'firebase/firestore';

export const BLUEPRINT_LIMITS = {
  uidMaxLength: 128,
  uidPattern: /^[a-zA-Z0-9_-]+$/,
  displayNameMinLength: 2,
  displayNameMaxLength: 40,
  cohortMinLength: 2,
  cohortMaxLength: 50,
  selfieMinLength: 50,
  selfieMaxLength: 60000,
  selfiePattern: /^data:image\/(jpeg|webp);base64,[A-Za-z0-9+/=]+$/,
  maxTopicsCount: 13,
  maxCUsCount: 4,
  maxTotalScore: 100000,
  maxFinalScore: 10000,
} as const;

export type DiagramType =
  | 'schematic_symbols'
  | 'layout_plan'
  | 'cable_calculation'
  | 'db_board'
  | 'cable_colors'
  | 'megger_test'
  | 'rccb_test'
  | 'fault_diagnosis'
  | 'loto_safety'
  | 'dol_ladder'
  | 'motor_terminals'
  | 'clamp_meter';

export interface QuizQuestion {
  id: string;
  cuId: string;
  waId: string;
  prompt: string;
  diagramType: DiagramType;
  diagramLabel: string;
  diagramHighlight?: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  points: number;
}

export interface WorkActivity {
  id: string;
  cuId: string;
  code: string;
  title: string;
  subtitle: string;
  passThresholdPercent: number;
  questions: QuizQuestion[];
}

export interface CompetencyUnit {
  id: string;
  code: string;
  nossCode: string;
  title: string;
  englishTitle: string;
  summary: string;
  emblemImage: string;
  workActivities: WorkActivity[];
}

export interface PlayerPublicProfile {
  uid: string;
  displayName: string;
  cohort: string;
  selfieDataUrl: string;
  selfieVerified: boolean;
  totalScore: number;
  completedTopicsCount: number;
  completedCUsCount: number;
  finalCompleted: boolean;
  finalScore: number;
  bestStreak: number;
  completedTopics: string[];
  completedCUs: string[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface TopicProgressRecord {
  uid: string;
  topicId: string;
  cuId: string;
  bestScore: number;
  bestAccuracy: number;
  passed: boolean;
  attempts: number;
  updatedAt: Timestamp;
}

export type AppScreen =
  | 'TITLE'
  | 'SELFIE_REGISTER'
  | 'HUB'
  | 'PLAYING';
