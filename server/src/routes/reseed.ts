import { Router, Request, Response } from 'express';
import { getDb } from '../db/database.js';
import { seedQuestions } from '../db/seed.js';
import { generateQuestions } from '../services/openai.js';
import { ReseedResult } from '../types/index.js';

const router = Router();

function insertQuestions(questions: typeof seedQuestions): void {
  const db = getDb();
  const insert = db.prepare(`
    INSERT INTO questions
      (title, description, buggy_code, correct_code, options, correct_answer, explanation, difficulty, category, language)
    VALUES
      (@title, @description, @buggyCode, @correctCode, @options, @correctAnswer, @explanation, @difficulty, @category, @language)
  `);

  const insertMany = db.transaction((qs: typeof seedQuestions) => {
    for (const q of qs) {
      insert.run({
        title: q.title,
        description: q.description,
        buggyCode: q.buggyCode,
        correctCode: q.correctCode,
        options: JSON.stringify(q.options),
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        difficulty: q.difficulty,
        category: q.category,
        language: q.language,
      });
    }
  });

  insertMany(questions);
}

// POST /api/reseed — regenerates questions using OpenAI (requires OPENAI_API_KEY)
router.post('/', async (_req: Request, res: Response<ReseedResult>) => {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    res.status(400).json({
      success: false,
      message: 'OPENAI_API_KEY is not configured in server/.env',
    });
    return;
  }

  try {
    const db = getDb();
    const questions = await generateQuestions(apiKey, 60);

    db.prepare('DELETE FROM questions').run();
    insertQuestions(questions);

    const { count } = db
      .prepare('SELECT COUNT(*) as count FROM questions')
      .get() as { count: number };

    res.json({ success: true, message: 'Questions regenerated successfully', count });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    res.status(500).json({ success: false, message });
  }
});

export { router as reseedRouter, insertQuestions };
