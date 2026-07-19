import React, { createContext, useContext, useState } from 'react';
import { fetchQuestions, evaluateAnswers } from '../api/backend';

const InterviewContext = createContext(null);

export function useInterview() {
  return useContext(InterviewContext);
}

export function InterviewProvider({ children }) {
  const [settings, setSettings] = useState({ type: 'Technical', difficulty: 'Medium', count: 5 });
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function startInterview(opts = {}) {
    const cfg = { ...settings, ...opts };
    setSettings(cfg);
    setLoading(true);
    const qs = await fetchQuestions({ type: cfg.type, count: Number(cfg.count) || 5 });
    setQuestions(qs);
    setAnswers(Array(qs.length).fill(''));
    setIndex(0);
    setResult(null);
    setLoading(false);
  }

  function submitAnswer(answer) {
    setAnswers((prev) => {
      const copy = [...prev];
      copy[index] = answer;
      return copy;
    });
  }

  function next() {
    setIndex((i) => Math.min(i + 1, questions.length - 1));
  }

  function prev() {
    setIndex((i) => Math.max(i - 1, 0));
  }

  async function finish() {
    setLoading(true);
    const res = await evaluateAnswers(questions, answers);
    setResult(res);
    setLoading(false);
    return res;
  }

  function reset() {
    setQuestions([]);
    setAnswers([]);
    setIndex(0);
    setResult(null);
  }

  return (
    <InterviewContext.Provider value={{ settings, setSettings, questions, answers, index, result, loading, startInterview, submitAnswer, next, prev, finish, reset }}>
      {children}
    </InterviewContext.Provider>
  );
}
