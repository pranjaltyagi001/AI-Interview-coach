import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";
import AuthPanel from "../components/AuthPanel";
import AnalyticsDashboard from "../components/AnalyticsDashboard";
import Dashboard from "../components/Dashboard";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeatureCard />
      <AuthPanel />
      <Dashboard />
      <AnalyticsDashboard history={[]} />
      <Footer />
    </>
  );
}

export default Home;