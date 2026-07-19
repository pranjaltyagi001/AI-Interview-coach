import { useMemo } from 'react';

function AnalyticsDashboard({ history = [] }) {
  const metrics = useMemo(() => {
    if (!history.length) {
      return { averageScore: 0, totalInterviews: 0, bestScore: 0 };
    }

    const scores = history.map((entry) => Number(entry.score || 0));
    return {
      averageScore: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
      totalInterviews: history.length,
      bestScore: Math.max(...scores),
    };
  }, [history]);

  return (
    <section style={{ padding: '36px 6%', color: 'white' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 24, padding: 32 }}>
        <h2 style={{ marginBottom: 12 }}>Analytics & Insights</h2>
        <p style={{ color: '#cbd5e1', marginBottom: 24 }}>Track your interview progress and identify areas that need more practice.</p>
        <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 16, padding: 18 }}>
            <div style={{ fontSize: 13, color: '#93c5fd', marginBottom: 8 }}>Total Interviews</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{metrics.totalInterviews}</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 16, padding: 18 }}>
            <div style={{ fontSize: 13, color: '#93c5fd', marginBottom: 8 }}>Average Score</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{metrics.averageScore}%</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 16, padding: 18 }}>
            <div style={{ fontSize: 13, color: '#93c5fd', marginBottom: 8 }}>Best Score</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{metrics.bestScore}%</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AnalyticsDashboard;
