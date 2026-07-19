import { useState, useEffect } from "react";
import "../styles/interview.css";
import { useInterview } from "../context/InterviewContext";
import { useNavigate } from "react-router-dom";
import VoiceAssistant from "../components/VoiceAssistant";
import LoadingSpinner from "../components/LoadingSpinner";

function Interview() {
  const navigate = useNavigate();
  const { questions, index, answers, submitAnswer, next, prev, finish, loading } = useInterview();
  const [value, setValue] = useState("");

  useEffect(() => {
    setValue(answers[index] || "");
  }, [index, answers]);

  if (loading && questions.length === 0) {
    return (
      <div className="interview-page">
        <div className="question-card" style={{ textAlign: 'center' }}>
          <LoadingSpinner label="Generating interview questions..." />
        </div>
      </div>
    );
  }

  if (!questions || questions.length === 0) {
    return (
      <div className="interview-page">
        <div className="question-card">
          <h1>No questions yet</h1>
          <p>Start from setup to begin your mock interview.</p>
        </div>
      </div>
    );
  }

  const q = questions[index];

  async function handleNext() {
    submitAnswer(value);
    if (index < questions.length - 1) next();
    else {
      await finish();
      navigate("/result");
    }
  }

  return (
    <div className="interview-page">
      <div className="interview-header">
        <div>
          <span className="pill">Question {index + 1} / {questions.length}</span>
          <h1>{q.text}</h1>
        </div>
        <div className="pill">Practice mode</div>
      </div>

      <div className="question-card">
        <h2>Answer</h2>
        <p>Type your answer below or use voice input to speak naturally.</p>
        <textarea rows={8} value={value} onChange={(e) => setValue(e.target.value)} placeholder="Type your answer here..." />
        <div style={{ marginTop: 12 }}>
          <VoiceAssistant onResult={(text) => setValue((prev) => (prev ? prev + ' ' + text : text))} />
        </div>
      </div>

      <div className="interview-actions">
        <button className="secondary" onClick={() => { submitAnswer(value); prev(); }} disabled={index === 0}>Previous</button>
        <button className="primary" onClick={handleNext}>{index < questions.length - 1 ? 'Next Question' : 'Finish Interview'}</button>
      </div>
    </div>
  );
}

export default Interview;