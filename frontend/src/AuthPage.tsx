import React, { useState } from 'react';
import { useAuth } from './AuthContext';
import './Auth.css';

const AuthPage: React.FC = () => {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(form.username, form.password);
      } else {
        if (!form.email) { setError('Email is required'); setLoading(false); return; }
        await register(form.username, form.email, form.password);
      }
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-root">
      <div className="auth-left">
        <div className="auth-brand">
          <span className="auth-brand-mark">✦</span>
          <span>Taskly</span>
        </div>
        <div className="auth-hero">
          <h1>Your days,<br /><em>finally</em><br />organized.</h1>
          <p>A personal task board built for focus — not noise.</p>
        </div>
        <div className="auth-stages">
          {['Todo', 'In Progress', 'Done'].map((s, i) => (
            <div key={s} className="auth-stage-pill" style={{ animationDelay: `${i * 0.1}s` }}>
              <span className={`stage-dot stage-dot--${s.toLowerCase().replace(' ', '')}`} />
              {s}
            </div>
          ))}
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card fade-in">
          <div className="auth-tabs">
            <button
              className={mode === 'login' ? 'active' : ''}
              onClick={() => { setMode('login'); setError(''); }}
            >Sign in</button>
            <button
              className={mode === 'register' ? 'active' : ''}
              onClick={() => { setMode('register'); setError(''); }}
            >Create account</button>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="field">
              <label>Username</label>
              <input
                type="text"
                placeholder="anant"
                value={form.username}
                onChange={e => setForm({ ...form, username: e.target.value })}
                required
                autoFocus
              />
            </div>

            {mode === 'register' && (
              <div className="field">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="anant@example.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
            )}

            <div className="field">
              <label>Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                required
                minLength={6}
              />
            </div>

            {error && <div className="auth-error">{error}</div>}

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? <span className="spinner" /> : mode === 'login' ? 'Sign in' : 'Get started'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
