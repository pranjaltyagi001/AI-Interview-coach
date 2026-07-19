import { describe, it, expect } from 'vitest';
import { evaluateAnswers } from './interviewData';

describe('evaluateAnswers', () => {
  it('returns a higher score for stronger, keyword-rich answers', () => {
    const weak = evaluateAnswers([{ text: 'ok', keywords: ['team'] }]);
    const strong = evaluateAnswers([{ text: 'I led the team through a difficult launch with clear planning and communication.', keywords: ['team', 'planning', 'communication'] }]);

    expect(weak.score).toBeLessThan(strong.score);
    expect(strong.summary).toMatch(/Strong|Good/);
  });
});
