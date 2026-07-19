import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { readUserProfile, saveUserProfile } from '../api/storage';
import { submitAuthForm } from '../api/auth';
import '../styles/login.css';

function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const profile = readUserProfile();
    if (profile?.email) {
      setEmail(profile.email);
      setMessage(`Welcome back, ${profile.email}`);
    }
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const result = submitAuthForm({ mode, name, email, password });
    setMessage(result.message);
    setIsSuccess(result.success);

    if (result.success) {
      saveUserProfile({
        email,
        name: mode === 'signup' ? name : readUserProfile()?.name || '',
        lastLogin: new Date().toISOString(),
        authMode: mode
      });
      setTimeout(() => navigate('/'), 900);
    }
  }

  return (
    <section className="login-page">
      <div className="login-card">
        <div className="login-hero">
          <p className="section-label">Access your workspace</p>
          <h1>{mode === 'signup' ? 'Create your account' : 'Welcome back'}</h1>
          <p>
            Sign in to save your profile, continue your interview prep, and track your progress.
          </p>
        </div>

        <div className="auth-toggle">
          <button className={mode === 'signin' ? 'active' : ''} onClick={() => setMode('signin')}>
            Sign In
          </button>
          <button className={mode === 'signup' ? 'active' : ''} onClick={() => setMode('signup')}>
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {mode === 'signup' ? (
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              type="text"
            />
          ) : null}

          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" />
          <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" />

          <button className="primary" type="submit">
            {mode === 'signup' ? 'Create account' : 'Sign in'}
          </button>
        </form>

        {message ? <p className={`login-message ${isSuccess ? 'success' : 'error'}`}>{message}</p> : null}
      </div>
    </section>
  );
}

export default Login;
