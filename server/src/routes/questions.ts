import { Router, Request, Response } from 'express';
import { getDb } from '../db/database.js';
import { Question } from '../types/index.js';

const router = Router();

function shuffleOptions(options: string[], correctAnswer: number): { options: string[]; correctAnswer: number } {
  const shuffled = [...options];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return { options: shuffled, correctAnswer: shuffled.indexOf(options[correctAnswer]) };
}

function rowToQuestion(row: Record<string, unknown>): Question {
  const rawOptions = JSON.parse(row.options as string) as string[];
  const rawCorrectAnswer = row.correct_answer as number;
  const { options, correctAnswer } = shuffleOptions(rawOptions, rawCorrectAnswer);

  return {
    id: row.id as number,
    title: row.title as string,
    description: row.description as string,
    buggyCode: row.buggy_code as string,
    correctCode: row.correct_code as string,
    options,
    correctAnswer,
    explanation: row.explanation as string,
    difficulty: row.difficulty as Question['difficulty'],
    category: row.category as Question['category'],
    language: row.language as Question['language'],
  };
}

// GET /api/questions — returns 50 random questions
router.get('/', (_req: Request, res: Response) => {
  const db = getDb();
  const total = (db.prepare('SELECT COUNT(*) as count FROM questions').get() as { count: number }).count;
  const limit = Math.min(50, total);

  const rows = db
    .prepare('SELECT * FROM questions ORDER BY RANDOM() LIMIT ?')
    .all(limit) as Record<string, unknown>[];

  res.json(rows.map(rowToQuestion));
});

// GET /api/questions/count
router.get('/count', (_req: Request, res: Response) => {
  const db = getDb();
  const { count } = db.prepare('SELECT COUNT(*) as count FROM questions').get() as { count: number };
  res.json({ count });
});

// GET /api/questions/random?exclude=1,2,3 — returns 1 random question not in the exclude list
router.get('/random', (req: Request, res: Response) => {
  const db = getDb();
  const excludeParam = req.query.exclude as string | undefined;
  const excludeIds = excludeParam
    ? excludeParam.split(',').map(Number).filter(n => Number.isInteger(n) && n > 0)
    : [];

  if (excludeIds.length === 0) {
    const row = db.prepare('SELECT * FROM questions ORDER BY RANDOM() LIMIT 1').get() as Record<string, unknown> | undefined;
    if (!row) { res.status(404).json({ error: 'No questions available' }); return; }
    res.json(rowToQuestion(row));
    return;
  }

  const placeholders = excludeIds.map(() => '?').join(', ');
  const row = db
    .prepare(`SELECT * FROM questions WHERE id NOT IN (${placeholders}) ORDER BY RANDOM() LIMIT 1`)
    .get(...excludeIds) as Record<string, unknown> | undefined;

  if (!row) {
    res.status(404).json({ error: 'No replacement question available' });
    return;
  }

  res.json(rowToQuestion(row));
});

export { router as questionsRouter };
