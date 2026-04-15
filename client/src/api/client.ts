import { Question, ReseedResult } from '../types';

export async function fetchQuestions(): Promise<Question[]> {
  const res = await fetch('/api/questions');
  if (!res.ok) throw new Error(`Failed to fetch questions: ${res.status}`);
  return res.json() as Promise<Question[]>;
}

export async function reseedQuestions(): Promise<ReseedResult> {
  const res = await fetch('/api/reseed', { method: 'POST' });
  return res.json() as Promise<ReseedResult>;
}

export async function fetchReplacementQuestion(excludeIds: number[]): Promise<Question | null> {
  const params = encodeURIComponent(excludeIds.join(','));
  const res = await fetch(`/api/questions/random?exclude=${params}`);
  if (!res.ok) return null;
  return res.json() as Promise<Question>;
}

export async function fetchQuestionCount(): Promise<number> {
  const res = await fetch('/api/questions/count');
  if (!res.ok) return 0;
  const data = (await res.json()) as { count: number };
  return data.count;
}
