import "../styles/result.css";
import { useInterview } from "../context/InterviewContext";
import { useNavigate } from "react-router-dom";

function Result() {
  const { result, reset } = useInterview();
  const navigate = useNavigate();

  if (!result) {
    return (
      <div className="result-page">
        <h1>📊 Interview Result</h1>
        <p>No results yet — try taking an interview.</p>
      </div>
    );
  }

  return (
    <div className="result-page">
      <div className="result-card">
        <div className="result-heading">
          <h1>📊 Interview Result</h1>
          <div className="score-pill">{result.score}%</div>
        </div>

        <div className="result-summary">
          <p>Here is a quick summary of your answers.</p>
        </div>

        <div className="result-comment">
          {result.feedback.map((f, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              <strong>Q:</strong> {f.q}
              <div style={{ color: '#cbd5e1' }}>{f.note}</div>
            </div>
          ))}
        </div>

        <div className="result-buttons">
          <button className="secondary" onClick={() => { reset(); navigate('/setup'); }}>Restart</button>
        </div>
      </div>
    </div>
  );
}

export default Result;
