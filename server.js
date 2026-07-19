import express from 'express';
import cors from 'cors';
import path from 'path';
import pdf from 'pdf-parse';
import { fileURLToPath } from 'url';
import { analyzeResumeText } from './src/api/resumeAnalysisLogic.js';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.post('/api/interview/questions', (req, res) => {
  const { type = 'Technical', count = 5 } = req.body || {};
  const sampleQuestions = [
    { id: 1, text: `Explain your approach to ${type.toLowerCase()} problem solving.` },
    { id: 2, text: 'Describe a time you learned quickly under pressure.' },
    { id: 3, text: 'How do you communicate technical ideas clearly?' },
  ];

  const result = Array.from({ length: count }, (_, index) => ({
    ...sampleQuestions[index % sampleQuestions.length],
    idx: index,
  }));

  res.json(result);
});

app.post('/api/interview/evaluate', (req, res) => {
  const { questions = [], answers = [] } = req.body || {};
  const score = Math.round((answers.filter(Boolean).length / Math.max(1, questions.length)) * 100);
  const feedback = questions.map((question, index) => ({
    q: question.text,
    note: answers[index] ? 'Strong answer structure and detail are present.' : 'No answer provided.',
  }));

  res.json({ score, feedback });
});

app.post('/api/resume/analyze', async (req, res) => {
  const { text = '', filename = 'resume.txt', jobDescription = '' } = req.body || {};
  const result = analyzeResumeText({ text, jobDescription });

  res.json({
    ...result,
    filename,
  });
});

app.use(express.static(path.join(__dirname, 'dist')));
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Interview Coach server listening on port ${PORT}`);
});
