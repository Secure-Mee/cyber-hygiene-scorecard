export type AreaType = 'Password' | 'MFA' | 'Update' | 'Backup' | 'Message Handling';

export type IndicatorType = 'SAFE' | 'LOW_RISK' | 'RISKY' | 'HIGH_RISK';

export type OptionLabel = 'A' | 'B' | 'C' | 'D';

export interface Option {
  label: OptionLabel;
  text: string;
}

export type SimulationType =
  | 'portal'
  | 'breach'
  | 'chat'
  | 'mfa_prompt'
  | 'push_prompt'
  | 'incoming_call'
  | 'popup_warning'
  | 'system_update'
  | 'app_eol'
  | 'file_backup'
  | 'external_disk'
  | 'ransomware'
  | 'phishing_sms'
  | 'courier_chat'
  | 'phishing_email';

export interface ScenarioSimulation {
  type: SimulationType;
  title?: string;
  subtitle?: string;
  meta?: Record<string, string>;
  content?: string;
}

// Skenario seperti dikirim backend: tanpa indikator dan penjelasan.
export interface Scenario {
  id: string;
  area: AreaType;
  question: string;
  options: Option[];
  simulation: ScenarioSimulation;
}

export interface UserAnswer {
  scenarioId: string;
  selectedOption: OptionLabel;
}

export type ScoreCategory = 'Baik' | 'Cukup' | 'Rentan' | 'Berisiko Tinggi';

// Satu jawaban yang membuat area terlemah rendah.
export interface ReasonItem {
  scenarioId: string;
  choice: OptionLabel;
  indicator: IndicatorType;
  points: number;
}

// Rincian satu skenario setelah dijawab (dikirim backend bersama hasil).
export interface ReviewItem {
  scenarioId: string;
  area: AreaType;
  question: string;
  choice: OptionLabel;
  choiceText: string;
  indicator: IndicatorType;
  points: number;
  safeChoice: OptionLabel;
  safeText: string;
  explanation: string;
}

// Hasil penilaian; semua angka dihitung backend.
export interface ScorecardResult {
  participantCode: string;
  pointsPerArea: Record<AreaType, number>; // 0 - 15
  scoresPerArea: Record<AreaType, number>; // 0 - 100
  totalScore: number;
  totalScoreRounded: number; // angka yang ditampilkan; kategori ditentukan dari angka ini
  category: ScoreCategory;
  feedback: string;
  weakestArea: AreaType | 'tidak ada';
  recommendation: string;
  reasons: ReasonItem[];
  review: ReviewItem[];
  closingLine: string; // [REVISI 3]
  weakestNearPerfect: boolean; // [REVISI 3]
}
