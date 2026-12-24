import {
  AreaType,
  IndicatorType,
  OptionLabel,
  Scenario,
  ScorecardResult,
  ScoreCategory,
  UserAnswer,
} from '../types';

const API_BASE = '/api';
const PESAN_BACKEND_MATI =
  'Server backend tidak merespons. Pastikan backend Flask sudah berjalan (python backend/app.py).';

interface ApiResponse {
  status: string;
  message?: string;
}

interface ScenariosResponse extends ApiResponse {
  data: Scenario[];
}

interface ParticipantResponse extends ApiResponse {
  participant_code: string;
}

interface SubmitResponse extends ApiResponse {
  participant_code: string;
  data: {
    poin_area: Record<AreaType, number>;
    skor_area: Record<AreaType, number>;
    total_skor: number;
    total_skor_rounded: number;
    kategori: ScoreCategory;
    umpan_balik: string;
    area_terlemah: AreaType | 'tidak ada';
    rekomendasi: string;
    alasan: { scenario_id: string; choice: OptionLabel; indicator: IndicatorType; points: number }[];
    kalimat_penutup: string; // [REVISI 3]
    area_hampir_sempurna: boolean; // [REVISI 3]
  };
  review: {
    scenario_id: string;
    area: AreaType;
    question: string;
    choice: OptionLabel;
    choice_text: string;
    indicator: IndicatorType;
    points: number;
    safe_choice: OptionLabel;
    safe_text: string;
    explanation: string;
  }[];
}

async function callApi<T extends ApiResponse>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE}${path}`, init);
  } catch {
    throw new Error(PESAN_BACKEND_MATI);
  }

  let body: T | null = null;
  try {
    body = (await response.json()) as T;
  } catch {
    // respons bukan JSON, misalnya proxy gagal menghubungi backend
  }

  if (!response.ok || !body || body.status !== 'success') {
    throw new Error(body?.message ?? PESAN_BACKEND_MATI);
  }
  return body;
}

export async function requestParticipantCode(): Promise<string> {
  const body = await callApi<ParticipantResponse>('/participant', { method: 'POST' });
  return body.participant_code;
}

export async function fetchScenarios(): Promise<Scenario[]> {
  const body = await callApi<ScenariosResponse>('/scenarios');
  if (!Array.isArray(body.data) || body.data.length === 0) {
    throw new Error('Backend tidak mengirim skenario.');
  }
  return body.data;
}

export async function submitAssessment(
  participantCode: string,
  answers: UserAnswer[],
): Promise<ScorecardResult> {
  const body = await callApi<SubmitResponse>('/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      participant_code: participantCode,
      answers: answers.map((a) => ({ scenario_id: a.scenarioId, choice: a.selectedOption })),
    }),
  });

  const { data } = body;
  return {
    participantCode: body.participant_code,
    pointsPerArea: data.poin_area,
    scoresPerArea: data.skor_area,
    totalScore: data.total_skor,
    totalScoreRounded: data.total_skor_rounded,
    category: data.kategori,
    feedback: data.umpan_balik,
    weakestArea: data.area_terlemah,
    recommendation: data.rekomendasi,
    closingLine: data.kalimat_penutup, // [REVISI 3]
    weakestNearPerfect: data.area_hampir_sempurna, // [REVISI 3]
    reasons: data.alasan.map((r) => ({
      scenarioId: r.scenario_id,
      choice: r.choice,
      indicator: r.indicator,
      points: r.points,
    })),
    review: body.review.map((r) => ({
      scenarioId: r.scenario_id,
      area: r.area,
      question: r.question,
      choice: r.choice,
      choiceText: r.choice_text,
      indicator: r.indicator,
      points: r.points,
      safeChoice: r.safe_choice,
      safeText: r.safe_text,
      explanation: r.explanation,
    })),
  };
}
