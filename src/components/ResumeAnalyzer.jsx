import { useEffect, useMemo, useState } from 'react';
import { analyzeResume } from '../api/backend';
import { readResumeHistory, saveResumeAnalysis } from '../api/storage';

function ResumeAnalyzer() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [history, setHistory] = useState([]);

  function handleFileUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      setText(content);
    };
    reader.onerror = () => setError('Unable to read the selected file.');
    reader.readAsText(file);
  }

  useEffect(() => {
    setHistory(readResumeHistory());
  }, []);

  async function handleAnalyze() {
    if (!text.trim()) {
      setError('Upload a PDF or paste resume text to analyze.');
      return;
    }

    setError('');
    setLoading(true);
    try {
      const response = await analyzeResume(text, fileName || 'resume.txt', jobDescription);
      const nextHistory = saveResumeAnalysis(response);
      setHistory(nextHistory);
      setResult(response);
    } catch (err) {
      setError(err.message || 'Unable to analyze resume right now.');
    } finally {
      setLoading(false);
    }
  }

  const summaryRows = useMemo(() => {
    if (!result) return [];
    return [
      { label: 'ATS Score', value: `${result.score}/100` },
      { label: 'Word count', value: result.wordCount ?? 'n/a' },
      { label: 'AI summary', value: result.summary },
      { label: 'Target role', value: result.targetRole || 'General professional' },
      { label: 'Job match', value: `${result.matchScore ?? 0}/100` },
    ];
  }, [result]);

  return (
    <section style={{ padding: '36px 6%', color: 'white' }}>
      <div style={{ maxWidth: 980, margin: '0 auto', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 24, padding: 32 }}>
        <h2 style={{ marginBottom: 12 }}>Resume Analyzer</h2>
        <p style={{ color: '#cbd5e1', marginBottom: 20 }}>Upload a PDF or text resume, paste a job description, and get an ATS-style review with AI recommendations tailored to the role.</p>

        <div style={{ display: 'grid', gap: 12, marginBottom: 18 }}>
          <label style={{ fontWeight: 700 }}>Upload Resume</label>
          <input type="file" accept=".txt,.pdf" onChange={handleFileUpload} style={{ color: '#cbd5e1' }} />
          {fileName ? <p style={{ color: '#93c5fd' }}>Selected file: {fileName}</p> : null}
        </div>

        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={10} placeholder="Paste resume text here..." style={{ width: '100%', borderRadius: 16, padding: 16, background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.12)' }} />
        <textarea value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} rows={6} placeholder="Paste the job description here..." style={{ width: '100%', borderRadius: 16, padding: 16, marginTop: 14, background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.12)' }} />

        <div style={{ display: 'flex', gap: 12, marginTop: 16, flexWrap: 'wrap' }}>
          <button className="primary" onClick={handleAnalyze} disabled={loading}>{loading ? 'Analyzing...' : 'Analyze Resume'}</button>
          <button className="secondary" onClick={() => { setText(''); setJobDescription(''); setResult(null); setError(''); setFileName(''); }}>Clear</button>
        </div>

        {error ? <p style={{ color: '#fda4af', marginTop: 16 }}>{error}</p> : null}

        {result ? (
          <div style={{ marginTop: 24, display: 'grid', gap: 12 }}>
            {summaryRows.map((row) => (
              <div key={row.label} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 16, padding: 14 }}>
                <strong>{row.label}:</strong> {row.value}
              </div>
            ))}
            <div style={{ display: 'grid', gap: 10, gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
              <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 16, padding: 14 }}>
                <h4 style={{ marginBottom: 8 }}>Strengths</h4>
                <ul>{(result.strengths || []).map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 16, padding: 14 }}>
                <h4 style={{ marginBottom: 8 }}>Improvements</h4>
                <ul>{(result.improvements || []).map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </div>
            {result.sectionSuggestions?.length ? (
              <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 16, padding: 14 }}>
                <h4 style={{ marginBottom: 8 }}>Section suggestions</h4>
                <ul>{result.sectionSuggestions.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ) : null}
            {history.length ? (
              <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 16, padding: 14 }}>
                <h4 style={{ marginBottom: 8 }}>Recent analyses</h4>
                <ul>{history.slice(0, 4).map((entry) => <li key={entry.createdAt}>{entry.filename || 'resume'} — {entry.score}/100</li>)}</ul>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default ResumeAnalyzer;
