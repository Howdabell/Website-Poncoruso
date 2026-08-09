import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';
import './AdminLogin.css';

export default function AdminLogin() {
  const { login, isAuthenticated } = useAdmin();
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  /* Redirect if already logged in */
  useEffect(() => {
    if (isAuthenticated) navigate('/admin', { replace: true });
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    setError('');
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      setError('Username dan password wajib diisi');
      triggerShake();
      return;
    }
    setLoading(true);
    /* Simulate slight delay for UX */
    setTimeout(() => {
      const success = login(form.username, form.password);
      if (success) {
        navigate('/admin', { replace: true });
      } else {
        setError('Username atau password salah');
        triggerShake();
      }
      setLoading(false);
    }, 500);
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 600);
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-bg" />

      <div className={`admin-login-card${shake ? ' shake' : ''}`}>
        {/* Logo */}
        <div className="admin-login-logo">
          <div className="admin-login-logo-icon">🌿</div>
          <h1>Desa Poncoruso</h1>
          <p>Panel Administrasi</p>
        </div>

        {/* Form */}
        <form className="admin-login-form" onSubmit={handleSubmit} noValidate>
          {/* Username */}
          <div className="admin-login-field">
            <label htmlFor="admin-username">Username</label>
            <div className="admin-login-input-wrap">
              <span className="admin-login-input-icon">👤</span>
              <input
                id="admin-username"
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="Masukkan username"
                autoComplete="username"
                autoFocus
              />
            </div>
          </div>

          {/* Password */}
          <div className="admin-login-field">
            <label htmlFor="admin-password">Password</label>
            <div className="admin-login-input-wrap">
              <span className="admin-login-input-icon">🔑</span>
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Masukkan password"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  color: '#8A8474',
                  padding: '4px',
                  lineHeight: 1,
                }}
                aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {/* Error message */}
          {error && <div className="admin-login-error" role="alert">{error}</div>}

          {/* Submit */}
          <button
            id="admin-login-submit"
            type="submit"
            className="admin-login-btn"
            disabled={loading}
          >
            {loading ? '⏳ Memverifikasi...' : '🔐 Masuk ke Panel Admin'}
          </button>
        </form>

        <p className="admin-login-note">
          © {new Date().getFullYear()} Desa Poncoruso · Sistem Admin
        </p>
      </div>
    </div>
  );
}
