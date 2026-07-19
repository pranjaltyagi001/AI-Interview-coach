export function analyzeResumeText({ text = '', jobDescription = '' } = {}) {
  const cleaned = String(text || '').trim();
  const wordCount = cleaned ? cleaned.split(/\s+/).filter(Boolean).length : 0;
  const lowered = cleaned.toLowerCase();
  const jd = String(jobDescription || '').toLowerCase();
  const hasMetrics = /\d+%|\d+\s*(years|yrs|months)|\$\d+/i.test(cleaned);
  const hasKeywords = /(react|javascript|python|node|sql|ai|machine learning|team|lead|api|typescript|aws|docker|agile)/i.test(lowered);
  const jobKeywords = Array.from(
    new Set((jd.match(/[a-z0-9+#.]+/gi) || []).filter((word) => word.length > 2).slice(0, 12))
  );
  const matchedKeywords = jobKeywords.filter((keyword) => lowered.includes(keyword.toLowerCase()));
  const score = Math.min(
    100,
    50 + (hasMetrics ? 15 : 0) + (hasKeywords ? 15 : 0) + Math.min(15, Math.round(wordCount / 80)) + Math.min(10, matchedKeywords.length)
  );

  const strengths = [
    'Clear structure',
    'Relevant experience',
    hasKeywords ? 'Strong technical keywords' : 'Good professional narrative',
    hasMetrics ? 'Measurable impact' : 'Action-oriented content',
    matchedKeywords.length ? `Matches ${matchedKeywords.slice(0, 3).join(', ')}` : 'Good baseline coverage',
  ];

  const improvements = [
    'Add measurable impact',
    'Include tools and metrics',
    'Tailor for the target role',
    matchedKeywords.length ? 'Integrate more of the job description language' : 'Add role-specific keywords',
  ];

  const sectionSuggestions = [];
  if (!hasMetrics) sectionSuggestions.push('Add quantified achievements to the Experience section.');
  if (!hasKeywords) sectionSuggestions.push('Add more role-specific keywords to the Skills section.');
  if (!matchedKeywords.length) sectionSuggestions.push('Tailor your summary and skills to the target job description.');
  if (wordCount < 220) sectionSuggestions.push('Expand the summary with a stronger positioning statement.');

  return {
    score,
    summary: 'This resume shows strong ATS potential and a good fit for the target role with a few targeted improvements.',
    strengths,
    improvements,
    wordCount,
    targetRole: jobDescription ? 'Role match analysis' : 'Software Engineer / Product Role',
    matchScore: Math.min(100, Math.round((matchedKeywords.length / Math.max(1, jobKeywords.length)) * 100)),
    matchedKeywords: matchedKeywords.slice(0, 6),
    sectionSuggestions,
  };
}
