import { fetchQuestions as fallbackFetchQuestions, evaluateAnswers as fallbackEvaluateAnswers } from './mockBackend';

async function request(path, options = {}) {
  const response = await fetch(path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

export async function fetchQuestions({ type = 'Technical', count = 5 } = {}) {
  try {
    return await request('/api/interview/questions', {
      method: 'POST',
      body: JSON.stringify({ type, count }),
    });
  } catch (error) {
    console.warn('Falling back to local interview questions:', error);
    return fallbackFetchQuestions({ type, count });
  }
}

export async function evaluateAnswers(questions = [], answers = []) {
  try {
    return await request('/api/interview/evaluate', {
      method: 'POST',
      body: JSON.stringify({ questions, answers }),
    });
  } catch (error) {
    console.warn('Falling back to local scoring:', error);
    return fallbackEvaluateAnswers(questions, answers);
  }
}

export async function analyzeResume(text = '', filename = 'resume.txt', jobDescription = '') {
  try {
    return await request('/api/resume/analyze', {
      method: 'POST',
      body: JSON.stringify({ text, filename, jobDescription }),
    });
  } catch (error) {
    console.warn('Falling back to local resume analysis:', error);
    const cleaned = String(text || '').trim();
    const wordCount = cleaned ? cleaned.split(/\s+/).filter(Boolean).length : 0;
    return {
      ...analyzeResumeText({ text: cleaned, jobDescription: '' }),
      filename,
      targetRole: 'Software Engineer / Product Role',
    };
  }
}
