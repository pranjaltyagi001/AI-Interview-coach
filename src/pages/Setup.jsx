import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/setup.css";
import { useInterview } from "../context/InterviewContext";
import LoadingSpinner from "../components/LoadingSpinner";

function Setup() {
  const navigate = useNavigate();
  const { startInterview, loading } = useInterview();
  const [type, setType] = useState("Technical");
  const [difficulty, setDifficulty] = useState("Medium");
  const [count, setCount] = useState(5);

  async function handleStart() {
    await startInterview({ type, difficulty, count });
    navigate("/interview");
  }

  return (
    <div className="setup-page">
      <div className="setup-card">
        <span className="tag">AI POWERED PRACTICE</span>
        <h1>Prepare for your next interview</h1>
        <p>Choose a format that matches your target role and launch a realistic mock interview experience.</p>

        <div className="field-group">
          <label>Interview Type</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option>Technical</option>
            <option>HR</option>
            <option>Aptitude</option>
            <option>Behavioural</option>
          </select>
        </div>

        <div className="field-group">
          <label>Difficulty</label>
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </div>

        <div className="field-group">
          <label>Number of Questions</label>
          <select value={count} onChange={(e) => setCount(e.target.value)}>
            <option value={3}>3</option>
            <option value={5}>5</option>
            <option value={10}>10</option>
          </select>
        </div>

        <button className="primary" onClick={handleStart} disabled={loading}>
          {loading ? <LoadingSpinner label="Preparing interview..." /> : "Start AI Interview →"}
        </button>
      </div>
    </div>
  );
}

export default Setup;