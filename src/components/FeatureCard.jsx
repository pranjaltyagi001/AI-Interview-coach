import "../styles/features.css";
import { FaMicrophone, FaBrain, FaFileAlt } from "react-icons/fa";

function FeatureCard() {
  const features = [
    {
      icon: <FaMicrophone />,
      title: "Voice Interview",
      desc: "Speak naturally and practice real interview scenarios with voice support."
    },
    {
      icon: <FaBrain />,
      title: "AI Feedback",
      desc: "Get instant, structured feedback that helps you improve quickly."
    },
    {
      icon: <FaFileAlt />,
      title: "Resume Analyzer",
      desc: "Review your resume with ATS-style guidance and role-focused suggestions."
    }
  ];

  return (
    <section className="features">
      <div className="features-shell">
        <div className="features-heading">
          <p className="section-label">What makes it powerful</p>
          <h2>Everything you need to prepare like a professional</h2>
        </div>

        <div className="feature-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureCard;