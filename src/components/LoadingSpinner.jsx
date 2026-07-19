function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, padding: 24 }}>
      <div style={{ width: 46, height: 46, border: '3px solid rgba(255,255,255,0.12)', borderTopColor: '#60a5fa', borderRadius: '50%', animation: 'spin 0.9s linear infinite' }} />
      <p style={{ color: '#cbd5e1', margin: 0 }}>{label}</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export default LoadingSpinner;
