import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { getDb } from './db/database.js';
import { seedQuestions } from './db/seed.js';
import { questionsRouter } from './routes/questions.js';
import { reseedRouter, insertQuestions } from './routes/reseed.js';

const PORT = Number(process.env.PORT) || 3001;
const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// Routes
app.use('/api/questions', questionsRouter);
app.use('/api/reseed', reseedRouter);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// Seed DB on first run
function bootstrapDb(): void {
  const db = getDb();
  const { count } = db
    .prepare('SELECT COUNT(*) as count FROM questions')
    .get() as { count: number };

  if (count === 0) {
    console.log('Seeding database with initial questions…');
    insertQuestions(seedQuestions);
    console.log(`Seeded ${seedQuestions.length} questions.`);
  } else {
    console.log(`Database has ${count} questions.`);
  }
}

bootstrapDb();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
