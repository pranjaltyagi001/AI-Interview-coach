// Lightweight mock backend for interview flow
function delay(ms) {
  return new Promise((res) => setTimeout(res, ms));
}

function sanitize(input) {
  // lightweight sanitization: remove script tags and on* handlers
  if (!input) return '';
  return String(input)
    .replace(/<\s*script[^>]*>.*?<\s*\/\s*script\s*>/gi, '')
    .replace(/on\w+\s*=\s*\"[^\"]*\"/gi, '')
    .replace(/on\w+\s*=\s*'[^']*'/gi, '');
}

const SAMPLE_QUESTIONS = {
  Technical: [
    { id: 1, text: "Explain the difference between == and === in JavaScript." },
    { id: 2, text: "What is a closure and give an example use-case." },
    { id: 3, text: "Describe event loop in Node.js." },
    { id: 4, text: "How do you optimize React rendering?" },
    { id: 5, text: "What are RESTful APIs and HTTP verbs?" }
  ],
  HR: [
    { id: 11, text: "Tell me about a time you handled conflict at work." },
    { id: 12, text: "What motivates you to perform well?" },
    { id: 13, text: "Where do you see yourself in 5 years?" }
  ],
  Behavioural: [
    { id: 21, text: "Describe a situation where you had to adapt quickly." },
    { id: 22, text: "How do you handle tight deadlines?" }
  ],
  Aptitude: [
    { id: 31, text: "If a train travels 60km in 1.5 hours, what's its speed?" },
    { id: 32, text: "Solve: 2x + 3 = 11" }
  ]
};

export async function fetchQuestions({ type = 'Technical', count = 5 } = {}) {
  await delay(300); // simulate network
  const pool = SAMPLE_QUESTIONS[type] || SAMPLE_QUESTIONS.Technical;
  // simple selection: repeat or slice to reach count
  const result = [];
  for (let i = 0; i < count; i++) {
    result.push(pool[i % pool.length]);
  }
  return result.map((q, idx) => ({ ...q, idx }));
}

function scoreAnswer(text = '') {
  const normalized = sanitize(text || '').trim();
  if (!normalized) return 0;

  const lengthScore = Math.min(60, Math.max(10, Math.round(normalized.length / 4)));
  const depthScore = normalized.split(/\s+/).length > 18 ? 20 : 10;
  return Math.min(100, lengthScore + depthScore);
}

export async function evaluateAnswers(questions = [], answers = []) {
  await delay(500);
  let score = 0;
  const feedback = [];

  questions.forEach((q, i) => {
    const ans = sanitize(answers[i] || '').trim();
    const answerScore = scoreAnswer(ans);
    score += answerScore;

    if (ans.length === 0) feedback.push({ q: q.text, note: 'No answer provided.' });
    else if (answerScore >= 70) feedback.push({ q: q.text, note: 'Strong answer — clear, detailed, and relevant.' });
    else if (answerScore >= 40) feedback.push({ q: q.text, note: 'Good answer — add a bit more detail or structure.' });
    else feedback.push({ q: q.text, note: 'Short answer — try to elaborate with examples.' });
  });

  const percentage = Math.round((score / Math.max(1, questions.length)));
  return { score: percentage, feedback };
}
