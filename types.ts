export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  ASSESSMENT = 'ASSESSMENT',
  INTERVENTIONS = 'INTERVENTIONS',
  REPORTS = 'REPORTS'
}

export enum AssessmentStatus {
  NORMAL = 'Dentro do Padrão Esperado',
  WARNING = 'Atenção Necessária',
  ALERT = 'Sinal de Alerta'
}

export enum AreaType {
  LANGUAGE = 'Linguagem',
  MOTOR_OROFACIAL = 'Motricidade Orofacial',
  COGNITION = 'Cognição e Socioemocional'
}

export interface AssessmentInput {
  childAgeMonths: number;
  vocabularyList: string; // Comma separated
  motorSkills: Record<string, boolean>; // e.g., "tongue_out": true
  cognitionChecklist: Record<string, boolean>;
  notes: string;
}

export interface AssessmentResult {
  id: string;
  date: string;
  status: AssessmentStatus;
  deviationPercent: number; // 0 to 100 (0 = perfect match to milestone, negative = delay)
  strengths: string[];
  improvements: string[];
  summary: string;
}

export interface Exercise {
  id: string;
  title: string;
  category: AreaType;
  duration: string;
  description: string;
  videoPlaceholderColor: string;
}

export interface ChildProfile {
  name: string;
  birthDate: string;
  currentAgeMonths: number;
}
