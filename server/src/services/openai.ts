import OpenAI from 'openai';
import { SeedQuestion } from '../types/index.js';

const SYSTEM_PROMPT = `You are an expert JavaScript/TypeScript/React educator.
Generate code review quiz questions in JSON format.

Each question must have:
- title: short descriptive name (max 60 chars)
- description: one sentence describing what the developer is trying to do and what to identify
- buggyCode: code snippet with a realistic bug (4-15 lines, no line numbers)
- correctCode: the fixed version with a brief comment
- options: array of exactly 4 strings — plausible multiple-choice answers, one correct
- correctAnswer: 0-based index of the correct option (0, 1, 2, or 3)
- explanation: 2-4 sentence explanation of the bug and fix
- difficulty: "easy" | "medium" | "hard"
- category: "javascript" | "typescript" | "react"
- language: "javascript" | "typescript" | "jsx" | "tsx"

Rules:
- Bugs must be realistic mistakes developers actually make
- All 4 options must be plausible (no obviously silly wrong answers)
- Vary difficulty across the set
- For react category use language "jsx" or "tsx"
- For typescript category use language "typescript"
- For javascript category use language "javascript"
- buggyCode should compile/parse (just have logical or type bugs, not syntax errors)

Return ONLY a valid JSON array — no markdown, no commentary.`;

export async function generateQuestions(
  apiKey: string,
  count: number = 60
): Promise<SeedQuestion[]> {
  const client = new OpenAI({ apiKey });

  const prompt = `Generate ${count} code review quiz questions.
Mix the categories evenly: ~${Math.floor(count / 3)} javascript, ~${Math.floor(count / 3)} typescript, ~${count - Math.floor(count / 3) * 2} react.
Mix difficulties: ~40% easy, ~40% medium, ~20% hard.
Focus on: type coercion, closures, async/await, React hooks rules, TypeScript generics, common pitfalls.
Return a JSON array of ${count} question objects.`;

  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: prompt },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.8,
    max_tokens: 16000,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error('No content in OpenAI response');

  const parsed = JSON.parse(content);
  // OpenAI wraps it in an object when using json_object mode
  const questions: unknown[] = Array.isArray(parsed)
    ? parsed
    : (parsed.questions ?? Object.values(parsed)[0]);

  if (!Array.isArray(questions)) {
    throw new Error('OpenAI did not return an array of questions');
  }

  return questions as SeedQuestion[];
}
