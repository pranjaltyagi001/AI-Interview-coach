import { useEffect, useState } from 'react';
import { readUserProfile, saveUserProfile } from '../api/storage';

function AuthPanel() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const profile = readUserProfile();
    if (profile?.email) {
      setEmail(profile.email);
      setMessage(`Welcome back, ${profile.email}!`);
    }
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) {
      setMessage('Please enter both email and password.');
      return;
    }

    saveUserProfile({ email, passwordLength: password.length });
    setMessage(`Welcome, ${email}! Your profile is saved locally.`);
  }

  return (
    <section style={{ padding: '36px 6%', color: 'white' }}>
      <div style={{ maxWidth: 760, margin: '0 auto', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 24, padding: 32 }}>
        <h2 style={{ marginBottom: 8 }}>Authentication & Profiles</h2>
        <p style={{ color: '#cbd5e1', marginBottom: 22 }}>A lightweight auth flow is now wired locally so your app can be extended to Firebase, Supabase, or a custom backend easily.</p>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" style={{ padding: 14, borderRadius: 12, border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.05)', color: 'white' }} />
          <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" style={{ padding: 14, borderRadius: 12, border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.05)', color: 'white' }} />
          <button className="primary" type="submit">Create Session</button>
        </form>
        {message ? <p style={{ marginTop: 16, color: '#93c5fd' }}>{message}</p> : null}
      </div>
    </section>
  );
}

export default AuthPanel;
