const questionSet = [
  {
    id: 1,
    question: "Tell me about yourself.",
    keywords: ["experience", "skills", "team", "motivated"],
  },
  {
    id: 2,
    question: "Why do you want this role?",
    keywords: ["passion", "career", "impact", "growth"],
  },
  {
    id: 3,
    question: "How do you handle tough deadlines?",
    keywords: ["planning", "prioritize", "focus", "communication"],
  },
  {
    id: 4,
    question: "Describe a challenge you solved.",
    keywords: ["problem", "solution", "collaboration", "results"],
  },
  {
    id: 5,
    question: "What are your strengths?",
    keywords: ["adaptable", "organized", "creative", "reliable"],
  },
  {
    id: 6,
    question: "What would you improve about your last job?",
    keywords: ["learning", "feedback", "process", "team"],
  },
  {
    id: 7,
    question: "How do you stay positive under pressure?",
    keywords: ["focus", "habits", "support", "routine"],
  },
  {
    id: 8,
    question: "How do you prepare for technical interviews?",
    keywords: ["practice", "study", "projects", "research"],
  },
  {
    id: 9,
    question: "How do you manage feedback?",
    keywords: ["listen", "improve", "adapt", "growth"],
  },
  {
    id: 10,
    question: "Describe a time you led a team.",
    keywords: ["leadership", "delegate", "support", "results"],
  },
];

const difficultyMap = {
  Easy: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  Medium: [1, 2, 3, 4, 5, 6, 7, 8, 9, 0],
  Hard: [2, 4, 6, 8, 1, 3, 5, 7, 9, 0],
};

export function getQuestions({ difficulty = "Medium", numberOfQuestions = 5 }) {
  const order = difficultyMap[difficulty] ?? difficultyMap.Medium;
  return order
    .slice(0, numberOfQuestions)
    .map((index) => questionSet[index]);
}

function scoreAnswer(answer = {}) {
  const text = String(answer?.text || "").trim();
  const keywords = Array.isArray(answer?.keywords) ? answer.keywords : [];
  const normalizedText = text.toLowerCase();
  const keywordMatches = keywords.filter((keyword) =>
    normalizedText.includes(String(keyword).toLowerCase())
  ).length;

  const lengthScore = Math.min(40, Math.max(8, Math.round(text.length / 4)));
  const keywordScore = Math.round((keywordMatches / Math.max(1, keywords.length)) * 60);

  return Math.min(100, lengthScore + keywordScore);
}

export function evaluateAnswers(answers = []) {
  const total = answers.reduce((sum, answer) => sum + scoreAnswer(answer), 0);
  const score = Math.round(total / Math.max(answers.length, 1));
  const summary =
    score >= 80
      ? "Strong interview performance with confident answers."
      : score >= 60
      ? "Good answers, with room to polish a few points."
      : "Keep practicing stronger structure and keywords in your responses.";

  return {
    score,
    summary,
    comment:
      score >= 80
        ? "Excellent work. You are interview-ready!"
        : score >= 60
        ? "Good progress — sharpen your delivery and examples."
        : "Focus on structure, storytelling, and confidence.",
  };
}
