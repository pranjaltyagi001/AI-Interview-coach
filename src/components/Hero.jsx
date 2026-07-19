import { useNavigate } from "react-router-dom";
import "../styles/hero.css";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="badge">🚀 AI-POWERED PRACTICE</div>

      <h1>
        Prepare like a top candidate
        <br />
        with realistic mock interviews
      </h1>

      <p>
        Practice technical, HR, aptitude and behavioural interviews with a polished experience,
        receive instant feedback, and sharpen your delivery with confidence.
      </p>

      <div className="hero-buttons">
        <button className="primary" onClick={() => navigate("/setup")}>🎤 Start Interview</button>
        <button className="secondary" onClick={() => navigate("/resume")}>📄 Analyze Resume</button>
      </div>

      <div className="hero-stats">
        <div><strong>3+</strong><span>Interview modes</span></div>
        <div><strong>ATS</strong><span>Resume insights</span></div>
        <div><strong>100%</strong><span>Practice-ready</span></div>
      </div>
    </section>
  );
}

export default Hero;
