import { Timestamp } from 'firebase/firestore';

export const MASTER_ADMIN_EMAIL = 'sirkingsystem@gmail.com';
export const MASTER_ADMIN_ID_DEFAULT = 'Master_admin';

export const BLUEPRINT_LIMITS = {
  uidMaxLength: 128,
  uidPattern: /^[a-zA-Z0-9_-]+$/,
  collegeIdMaxLength: 64,
  collegeNameMinLength: 2,
  collegeNameMaxLength: 80,
  classNameMinLength: 2,
  classNameMaxLength: 80,
  displayNameMinLength: 2,
  displayNameMaxLength: 40,
  cohortMinLength: 2,
  cohortMaxLength: 100,
  selfieMinLength: 50,
  selfieMaxLength: 60000,
  selfiePattern: /^data:image\/(jpeg|webp);base64,[A-Za-z0-9+/=]+$/,
  maxTopicsCount: 94,
  maxCUsCount: 29,
  maxTotalScore: 1000000,
  maxFinalScore: 40000,
} as const;

export type LevelId = 'T2' | 'T3' | 'T4' | 'T5';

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
  | 'clamp_meter'
  | 'three_phase_supply'
  | 'star_delta_starter'
  | 'forward_reverse'
  | 'power_factor'
  | 'hv_substation'
  | 'plc_vfd_solar'
  | 'overhead_line'
  | 'acmv_control'
  | 'soft_starter'
  | 'dc_motor'
  | 'diesel_genset_sync'
  | 'ups_battery';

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
  levelId?: LevelId;
  competencyCategory?: 'Core' | 'Elektif';
  code: string;
  nossCode: string;
  title: string;
  englishTitle: string;
  summary: string;
  emblemImage: string;
  workActivities: WorkActivity[];
}

export interface LearningLevel {
  id: LevelId;
  levelNumber: 2 | 3 | 4 | 5;
  shortLabel: string;
  nossCode: string;
  title: string;
  subtitle: string;
  voltageSystemLabel: string;
  competencyUnits: CompetencyUnit[];
  finalChallenge: WorkActivity;
}

export interface College {
  id: string;
  name: string;
  instructors: string[];
  active: boolean;
  createdBy: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface PlayerPublicProfile {
  uid: string;
  displayName: string;
  cohort: string;
  collegeId?: string;
  collegeName?: string;
  className?: string;
  instructorName?: string;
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
  completedLevels?: string[];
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
  | 'PLAYING'
  | 'ADMIN';
