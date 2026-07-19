import FeatureCard from "./FeatureCard";
import "../styles/features.css";

function Features() {
  return (
    <section className="features">
      <FeatureCard title="🎤 Voice Interview" text="Talk naturally with AI." />
      <FeatureCard title="📄 Resume Analyzer" text="Improve your ATS Score." />
      <FeatureCard title="📊 AI Feedback" text="Detailed interview report." />
    </section>
  );
}

export default Features;