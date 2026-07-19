import { useMemo, useState } from 'react';
import { readResumeHistory } from '../api/storage';

function Dashboard() {
  const [history] = useState(readResumeHistory());
  const metrics = useMemo(() => {
    if (!history.length) {
      return { average: 0, best: 0, count: 0 };
    }

    const scores = history.map((entry) => Number(entry.score || 0));
    return {
      average: Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length),
      best: Math.max(...scores),
      count: history.length,
    };
  }, [history]);

  return (
    <section style={{ padding: '36px 6%', color: 'white' }}>
      <div style={{ maxWidth: 960, margin: '0 auto', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 24, padding: 32 }}>
        <h2 style={{ marginBottom: 8 }}>Progress Dashboard</h2>
        <p style={{ color: '#cbd5e1', marginBottom: 20 }}>Track how your resumes are improving over time.</p>
        <div style={{ display: 'grid', gap: 14, gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
          <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 16, padding: 16 }}>
            <div style={{ color: '#93c5fd', fontSize: 13 }}>Analyses saved</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{metrics.count}</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 16, padding: 16 }}>
            <div style={{ color: '#93c5fd', fontSize: 13 }}>Average score</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{metrics.average}/100</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 16, padding: 16 }}>
            <div style={{ color: '#93c5fd', fontSize: 13 }}>Best score</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{metrics.best}/100</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
