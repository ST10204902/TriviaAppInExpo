import { decode } from 'he';

export type RawQuestion = {
  category: string;
  type: 'multiple' | 'boolean';
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
};

export type Question = {
  question: string;
  correct: string;
  options: string[]; // length 4
};

export const formatTimeMMSS = (totalSeconds: number): string => {
  const m = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, '0');
  const s = Math.floor(totalSeconds % 60)
    .toString()
    .padStart(2, '0');
  return `${m}:${s}`;
};

export function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const decodeHtml = (input: string): string => decode(input);

export async function fetchQuestionsOnce(): Promise<Question[]> {
  const res = await fetch('https://opentdb.com/api.php?amount=10&type=multiple');
  if (!res.ok) throw new Error('Network error');
  const data: { response_code: number; results: RawQuestion[] } = await res.json();
  if (data.response_code !== 0) throw new Error('API error');
  const qs = data.results.map((r) => {
    const question = decodeHtml(r.question);
    const correct = decodeHtml(r.correct_answer);
    const options = [correct, ...r.incorrect_answers.map(decodeHtml)];
    return { question, correct, options } as Question;
  });
  return qs;
}

export async function fetchQuestionsWithRetry(): Promise<Question[]> {
  const first = await fetchQuestionsOnce();
  if (first.length >= 10) return first;
  const second = await fetchQuestionsOnce();
  if (second.length >= 10) return second;
  throw new Error('Not enough questions');
}

