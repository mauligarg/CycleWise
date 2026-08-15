import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginAPI, registerAPI } from '../services/api';
import { syncFromMongoDB } from '../utils/storage';
import { FiLock, FiMail, FiUser, FiEye, FiEyeOff, FiArrowRight, FiHeart, FiShield, FiCalendar, FiStar, FiCheckCircle } from 'react-icons/fi';

const LoginPage = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login'); // 'login' | 'register'

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all required fields.');
      return;
    }

    setIsLoading(true);

    try {
      let result;

      if (mode === 'register') {
        if (!name) {
          setError('Please enter your display name.');
          setIsLoading(false);
          return;
        }

        result = await registerAPI(
          name,
          email,
          password,
          28
        );
      } else {
        result = await loginAPI(email, password);
      }

      localStorage.setItem(
        'cyclewise_auth',
        JSON.stringify(result)
      );

      localStorage.setItem(
        'cyclewise_profile',
        JSON.stringify({
          name: result.user.name,
          email: result.user.email,
          avatar: result.user.avatar || '🌸',
          ...(mode === 'register'
            ? { typicalCycleLength: 28 }
            : {})
        })
      );

      // Clear cached data from previous session to enforce multi-user isolation
      localStorage.removeItem('cyclewise_periods');
      localStorage.removeItem('cyclewise_daily_logs');
      await syncFromMongoDB();

      window.dispatchEvent(new Event('cyclewise_data_updated'));
      navigate('/dashboard');

    } catch (err) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    try {
      setError('');
      setIsLoading(true);

      const result = await loginAPI('sophia@cyclewise.app', 'demo123');

      localStorage.setItem('cyclewise_auth', JSON.stringify(result));
      localStorage.setItem('cyclewise_profile', JSON.stringify({
        name: result.user.name,
        email: result.user.email,
        avatar: result.user.avatar || '🌸'
      }));

      // Clear cached data from previous session to enforce multi-user isolation
      localStorage.removeItem('cyclewise_periods');
      localStorage.removeItem('cyclewise_daily_logs');
      await syncFromMongoDB();

      window.dispatchEvent(new Event('cyclewise_data_updated'));
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Demo account login unavailable.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pastel-login-container">
      {/* Background Pastel Animated Glow Blobs */}
      <div className="pastel-blob blob-1" />
      <div className="pastel-blob blob-2" />
      <div className="pastel-blob blob-3" />
      <div className="pastel-blob blob-4" />

      {/* Main Glassmorphic Login Shell */}
      <div className="pastel-login-shell">
        {/* Left Side: Pastel Wellness Branding Hero */}
        <div className="pastel-hero">
          <div className="pastel-hero-overlay" />
          <div className="pastel-hero-content">
            <div className="pastel-brand-badge">
              <div className="pastel-brand-icon-wrapper">
                <FiHeart size={26} className="pastel-brand-icon" />
              </div>
              <span className="pastel-brand-pill">Wellness & Rhythm</span>
            </div>

            <div className="pastel-hero-heading">
              <h1 className="pastel-title">CycleWise</h1>
              <p className="pastel-subtitle">Your personal cycle & rhythm companion</p>
            </div>

            {/* Feature Cards in Hero */}
            <div className="pastel-features-stack">
              <div className="pastel-feature-card">
                <div className="feature-icon-circle rose-circle">
                  <FiCalendar size={18} />
                </div>
                <div className="feature-text">
                  <strong>Smart Phase Tracking</strong>
                  <span>Accurate cycle phase forecasts & symptom trends</span>
                </div>
              </div>

              <div className="pastel-feature-card">
                <div className="feature-icon-circle sage-circle">
                  <FiShield size={18} />
                </div>
                <div className="feature-text">
                  <strong>Private & Isolated</strong>
                  <span>Multi-user encryption ensuring absolute privacy</span>
                </div>
              </div>

              <div className="pastel-feature-card">
                <div className="feature-icon-circle lavender-circle">
                  <FiStar size={18} />
                </div>
                <div className="feature-text">
                  <strong>Holistic Insights</strong>
                  <span>Hormonal energy mapping & daily logs</span>
                </div>
              </div>
            </div>

            {/* Bottom Quote Banner */}
            <div className="pastel-hero-quote">
              <span className="quote-sparkle">🌸</span>
              <p>“Empowering your body's natural rhythm with clarity & elegance.”</p>
            </div>
          </div>
        </div>

        {/* Right Side: Auth Form */}
        <div className="pastel-auth-wrapper">
          <div className="pastel-auth-card">
            <div className="pastel-auth-header">
              <h2>{mode === 'login' ? 'Welcome Back' : 'Begin Your Journey'}</h2>
              <p>
                {mode === 'login' 
                  ? 'Sign in to access your personalized cycle metrics' 
                  : 'Create your account to start tracking your rhythm'}
              </p>
            </div>

            {/* Mode Switcher Tabs */}
            <div className="pastel-auth-tabs">
              <button
                type="button"
                className={`pastel-tab ${mode === 'login' ? 'active' : ''}`}
                onClick={() => { setMode('login'); setError(''); setEmail(''); setPassword(''); setName(''); }}
              >
                Sign In
              </button>
              <button
                type="button"
                className={`pastel-tab ${mode === 'register' ? 'active' : ''}`}
                onClick={() => { setMode('register'); setError(''); setEmail(''); setPassword(''); setName(''); }}
              >
                Create Account
              </button>
            </div>

            {error && (
              <div className="pastel-error-banner">
                <span className="error-icon">⚠️</span>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="pastel-form">
              {mode === 'register' && (
                <div className="pastel-form-group">
                  <label className="pastel-label">Display Name</label>
                  <div className="pastel-input-wrapper">
                    <FiUser className="input-icon" />
                    <input
                      type="text"
                      className="pastel-input"
                      placeholder="e.g. Sophia Bennett"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}

              <div className="pastel-form-group">
                <label className="pastel-label">Email Address</label>
                <div className="pastel-input-wrapper">
                  <FiMail className="input-icon" />
                  <input
                    type="email"
                    className="pastel-input"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="pastel-form-group">
                <label className="pastel-label">Password</label>
                <div className="pastel-input-wrapper">
                  <FiLock className="input-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="pastel-input"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="pastel-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="pastel-submit-btn"
                disabled={isLoading}
              >
                <span>{isLoading ? 'Authenticating...' : (mode === 'login' ? 'Sign In' : 'Create Account')}</span>
                {!isLoading && <FiArrowRight size={18} className="btn-arrow" />}
              </button>

              <div className="pastel-divider">
                <span>OR</span>
              </div>

              <button
                type="button"
                onClick={handleDemoLogin}
                className="pastel-demo-btn"
                disabled={isLoading}
              >
                <FiStar size={16} className="demo-sparkle" />
                <span>Quick Demo Login (Sophia Bennett)</span>
              </button>
            </form>
          </div>

          <div className="pastel-footer-badge">
            <FiCheckCircle size={14} />
            <span>Encrypted & Private • Multi-User Isolated Storage</span>
          </div>
        </div>
      </div>

      <style>{`
        /* Pastel Login Page Container */
        .pastel-login-container {
          min-height: 100vh;
          width: 100vw;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #FAF5F7;
          position: relative;
          overflow: hidden;
          padding: 2rem 1.5rem;
          font-family: var(--font-family, 'Inter', sans-serif);
        }

        [data-theme='dark'] .pastel-login-container {
          background: #181316;
        }

        /* Ambient Glowing Pastel Blobs */
        .pastel-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          opacity: 0.7;
          pointer-events: none;
          animation: floatPastelBlob 14s ease-in-out infinite alternate;
        }

        .blob-1 {
          width: 480px;
          height: 480px;
          top: -12%;
          left: -8%;
          background: radial-gradient(circle, #FDE2E4 0%, #FFCAD4 100%);
        }

        .blob-2 {
          width: 520px;
          height: 520px;
          bottom: -15%;
          right: -8%;
          background: radial-gradient(circle, #E2ECE9 0%, #DFCCF1 100%);
          animation-delay: -5s;
        }

        .blob-3 {
          width: 380px;
          height: 380px;
          top: 35%;
          left: 45%;
          background: radial-gradient(circle, #FFF1E6 0%, #FAD2E1 100%);
          animation-delay: -9s;
        }

        .blob-4 {
          width: 300px;
          height: 300px;
          bottom: 10%;
          left: 5%;
          background: radial-gradient(circle, #E6EBE1 0%, #D8E2DC 100%);
          animation-delay: -3s;
        }

        [data-theme='dark'] .blob-1 { background: radial-gradient(circle, rgba(201, 112, 128, 0.25) 0%, rgba(154, 63, 82, 0.15) 100%); }
        [data-theme='dark'] .blob-2 { background: radial-gradient(circle, rgba(152, 128, 160, 0.25) 0%, rgba(107, 82, 113, 0.15) 100%); }
        [data-theme='dark'] .blob-3 { background: radial-gradient(circle, rgba(212, 160, 96, 0.2) 0%, rgba(189, 138, 63, 0.1) 100%); }
        [data-theme='dark'] .blob-4 { background: radial-gradient(circle, rgba(110, 132, 104, 0.2) 0%, rgba(110, 132, 104, 0.1) 100%); }

        @keyframes floatPastelBlob {
          0% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(30px, -25px) scale(1.06); }
          100% { transform: translate(-20px, 20px) scale(0.96); }
        }

        /* Glassmorphic Shell */
        .pastel-login-shell {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 960px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(24px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.9);
          border-radius: 32px;
          box-shadow: 0 28px 65px -12px rgba(180, 140, 160, 0.22), 0 0 0 1px rgba(240, 210, 225, 0.5);
          overflow: hidden;
          transition: all 0.3s ease;
        }

        [data-theme='dark'] .pastel-login-shell {
          background: rgba(38, 32, 35, 0.88);
          border-color: rgba(255, 255, 255, 0.1);
          box-shadow: 0 28px 65px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05);
        }

        /* Left Hero Section */
        .pastel-hero {
          position: relative;
          background: linear-gradient(145deg, #FFF0F5 0%, #F5E6F0 45%, #EADCF0 100%);
          padding: 3.5rem 2.75rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 1.5rem;
          border-right: 1px solid rgba(235, 215, 228, 0.6);
        }

        [data-theme='dark'] .pastel-hero {
          background: linear-gradient(145deg, #2E2229 0%, #292027 45%, #251B25 100%);
          border-right-color: rgba(255, 255, 255, 0.08);
        }

        .pastel-hero-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 1.5rem;
          position: relative;
          z-index: 2;
          width: 100%;
        }

        .pastel-brand-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
        }

        .pastel-brand-icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: 16px;
          background: linear-gradient(135deg, #E8A5C0 0%, #C9729B 100%);
          box-shadow: 0 8px 20px rgba(201, 114, 155, 0.38);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FFFFFF;
          animation: pulseIcon 3s ease-in-out infinite alternate;
        }

        @keyframes pulseIcon {
          0% { transform: scale(1); box-shadow: 0 8px 20px rgba(201, 114, 155, 0.38); }
          100% { transform: scale(1.05); box-shadow: 0 12px 28px rgba(201, 114, 155, 0.55); }
        }

        .pastel-brand-pill {
          font-size: 0.775rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #9A3F52;
          background: rgba(255, 255, 255, 0.75);
          padding: 5px 12px;
          border-radius: 999px;
          border: 1px solid rgba(243, 225, 227, 0.8);
        }

        [data-theme='dark'] .pastel-brand-pill {
          color: #E8A5C0;
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 255, 255, 0.1);
        }

        .pastel-hero-heading {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 0.35rem;
        }

        .pastel-title {
          font-family: var(--font-display, Georgia, serif);
          font-size: 2.25rem;
          font-weight: 700;
          color: #4A2B36;
          margin: 0;
          letter-spacing: -0.02em;
          text-align: center;
        }

        [data-theme='dark'] .pastel-title {
          color: #F4EEEC;
        }

        .pastel-subtitle {
          font-size: 0.925rem;
          color: #7D5F6E;
          margin: 0;
          line-height: 1.45;
          text-align: center;
        }

        [data-theme='dark'] .pastel-subtitle {
          color: #B5A4AC;
        }

        /* Features Stack */
        .pastel-features-stack {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 0.5rem;
          width: 100%;
        }

        .pastel-feature-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: rgba(255, 255, 255, 0.65);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.9);
          border-radius: 18px;
          padding: 0.9rem 1.1rem;
          box-shadow: 0 4px 15px rgba(220, 180, 200, 0.12);
          transition: all 0.25s ease;
        }

        [data-theme='dark'] .pastel-feature-card {
          background: rgba(255, 255, 255, 0.04);
          border-color: rgba(255, 255, 255, 0.08);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .pastel-feature-card:hover {
          transform: translateY(-2px);
          background: rgba(255, 255, 255, 0.85);
          box-shadow: 0 8px 24px rgba(220, 180, 200, 0.2);
        }

        [data-theme='dark'] .pastel-feature-card:hover {
          background: rgba(255, 255, 255, 0.07);
        }

        .feature-icon-circle {
          width: 38px;
          height: 38px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .rose-circle { background: #FDE2E4; color: #9A3F52; }
        .sage-circle { background: #E6EBE1; color: #5B7255; }
        .lavender-circle { background: #EAE3EC; color: #6B5271; }

        [data-theme='dark'] .rose-circle { background: rgba(254, 226, 228, 0.15); color: #F8A5C2; }
        [data-theme='dark'] .sage-circle { background: rgba(230, 235, 225, 0.15); color: #A8C6A3; }
        [data-theme='dark'] .lavender-circle { background: rgba(234, 227, 236, 0.15); color: #C8B6E2; }

        .feature-text {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .feature-text strong {
          font-size: 0.85rem;
          font-weight: 600;
          color: #4A2B36;
        }

        [data-theme='dark'] .feature-text strong { color: #F4EEEC; }

        .feature-text span {
          font-size: 0.775rem;
          color: #7D5F6E;
        }

        [data-theme='dark'] .feature-text span { color: #B5A4AC; }

        .pastel-hero-quote {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.65rem;
          background: rgba(255, 255, 255, 0.45);
          padding: 0.75rem 1rem;
          border-radius: 14px;
          border: 1px dashed rgba(201, 114, 155, 0.3);
          margin-top: 0.5rem;
          width: 100%;
        }

        [data-theme='dark'] .pastel-hero-quote {
          background: rgba(0, 0, 0, 0.15);
          border-color: rgba(255, 255, 255, 0.1);
        }

        .pastel-hero-quote p {
          font-size: 0.775rem;
          font-style: italic;
          color: #6E5361;
          margin: 0;
          line-height: 1.35;
          text-align: center;
        }

        [data-theme='dark'] .pastel-hero-quote p { color: #D0C3CA; }

        /* Right Form Section */
        .pastel-auth-wrapper {
          padding: 3.5rem 3rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 1.25rem;
          background: rgba(255, 255, 255, 0.5);
        }

        [data-theme='dark'] .pastel-auth-wrapper {
          background: rgba(38, 32, 35, 0.5);
        }

        .pastel-auth-card {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          width: 100%;
        }

        .pastel-auth-header {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .pastel-auth-header h2 {
          font-size: 1.5rem;
          font-weight: 700;
          color: #3D2C34;
          margin: 0 0 0.35rem 0;
          text-align: center;
        }

        [data-theme='dark'] .pastel-auth-header h2 { color: #F4EEEC; }

        .pastel-auth-header p {
          font-size: 0.85rem;
          color: #8A7580;
          margin: 0;
          text-align: center;
        }

        [data-theme='dark'] .pastel-auth-header p { color: #A79D9E; }

        /* Tabs */
        .pastel-auth-tabs {
          display: flex;
          background: #F4E6EC;
          padding: 5px;
          border-radius: 999px;
          border: 1px solid #EAD5DE;
        }

        [data-theme='dark'] .pastel-auth-tabs {
          background: #231B1F;
          border-color: #3A3335;
        }

        .pastel-tab {
          flex: 1;
          padding: 9px 16px;
          border-radius: 999px;
          font-size: 0.825rem;
          font-weight: 500;
          color: #7D6370;
          border: none;
          background: transparent;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        [data-theme='dark'] .pastel-tab { color: #A79D9E; }

        .pastel-tab.active {
          background: linear-gradient(135deg, #E8A5C0 0%, #C9729B 100%);
          color: #FFFFFF;
          font-weight: 600;
          box-shadow: 0 4px 14px rgba(201, 114, 155, 0.35);
        }

        /* Error Banner */
        .pastel-error-banner {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          background: #FDF2F4;
          color: #9A3F52;
          border: 1px solid #F5C6CB;
          padding: 0.75rem 1rem;
          border-radius: 14px;
          font-size: 0.825rem;
          font-weight: 500;
          animation: slideIn 0.2s ease-out;
        }

        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Form Controls */
        .pastel-form {
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
        }

        .pastel-form-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .pastel-label {
          font-size: 0.825rem;
          font-weight: 600;
          color: #4A3240;
        }

        [data-theme='dark'] .pastel-label { color: #E5DCDD; }

        .pastel-input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .pastel-input-wrapper .input-icon {
          position: absolute;
          left: 1rem;
          color: #A38B97;
          font-size: 1rem;
          pointer-events: none;
          transition: color 0.2s ease;
        }

        .pastel-input {
          width: 100%;
          padding: 0.75rem 1rem 0.75rem 2.6rem;
          border-radius: 14px;
          border: 1.5px solid #EAD5DE;
          background: #FCF8FA;
          color: #3D2C34;
          font-size: 0.875rem;
          outline: none;
          transition: all 0.25s ease;
        }

        [data-theme='dark'] .pastel-input {
          background: #231C20;
          border-color: #3A3236;
          color: #F4EEEC;
        }

        .pastel-input:focus {
          background: #FFFFFF;
          border-color: #E8A5C0;
          box-shadow: 0 0 0 4px rgba(232, 165, 192, 0.28);
        }

        [data-theme='dark'] .pastel-input:focus {
          background: #292024;
          border-color: #C97080;
          box-shadow: 0 0 0 4px rgba(201, 112, 128, 0.25);
        }

        .pastel-input-wrapper:focus-within .input-icon {
          color: #C9729B;
        }

        .pastel-password-toggle {
          position: absolute;
          right: 0.85rem;
          background: transparent;
          border: none;
          color: #A38B97;
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
          transition: color 0.2s ease;
        }

        .pastel-password-toggle:hover {
          color: #C9729B;
        }

        .pastel-hint {
          font-size: 0.75rem;
          color: #8A7580;
          margin-top: 0.15rem;
        }

        /* Buttons */
        .pastel-submit-btn {
          width: 100%;
          background: linear-gradient(135deg, #E8A5C0 0%, #C9729B 100%);
          color: #FFFFFF;
          border: none;
          border-radius: 999px;
          padding: 13px 24px;
          font-size: 0.925rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          cursor: pointer;
          box-shadow: 0 8px 24px rgba(201, 114, 155, 0.35);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          margin-top: 0.35rem;
        }

        .pastel-submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(201, 114, 155, 0.48);
          filter: brightness(1.03);
        }

        .pastel-submit-btn:active:not(:disabled) {
          transform: translateY(0);
        }

        .pastel-submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .btn-arrow {
          transition: transform 0.2s ease;
        }

        .pastel-submit-btn:hover .btn-arrow {
          transform: translateX(4px);
        }

        .pastel-divider {
          display: flex;
          align-items: center;
          text-align: center;
          color: #A38B97;
          font-size: 0.75rem;
          font-weight: 600;
          margin: 0.2rem 0;
        }

        .pastel-divider::before, .pastel-divider::after {
          content: '';
          flex: 1;
          border-bottom: 1px solid #EAD5DE;
        }

        [data-theme='dark'] .pastel-divider::before, [data-theme='dark'] .pastel-divider::after {
          border-bottom-color: #3A3335;
        }

        .pastel-divider span {
          padding: 0 0.85rem;
        }

        .pastel-demo-btn {
          width: 100%;
          background: linear-gradient(135deg, #F3EAF8 0%, #E9DEEE 100%);
          color: #6B4975;
          border: 1.5px solid #D8C3E5;
          border-radius: 999px;
          padding: 11px 20px;
          font-size: 0.85rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(107, 73, 117, 0.08);
          transition: all 0.25s ease;
        }

        [data-theme='dark'] .pastel-demo-btn {
          background: linear-gradient(135deg, #2A212D 0%, #251B27 100%);
          color: #C8B6E2;
          border-color: rgba(200, 182, 226, 0.25);
        }

        .pastel-demo-btn:hover:not(:disabled) {
          background: linear-gradient(135deg, #E9DEEE 0%, #DFCDE8 100%);
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(107, 73, 117, 0.16);
          border-color: #CBA5DA;
        }

        [data-theme='dark'] .pastel-demo-btn:hover:not(:disabled) {
          background: linear-gradient(135deg, #332737 0%, #2C1F30 100%);
        }

        .demo-sparkle {
          color: #986B9E;
        }

        [data-theme='dark'] .demo-sparkle { color: #C8B6E2; }

        .pastel-footer-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          margin-top: 1.5rem;
          font-size: 0.775rem;
          color: #8A7580;
        }

        [data-theme='dark'] .pastel-footer-badge { color: #A79D9E; }

        .pastel-footer-badge svg {
          color: #6E8468;
        }

        /* Responsive Breakpoints */
        @media (max-width: 880px) {
          .pastel-login-shell {
            grid-template-columns: 1fr;
            max-width: 460px;
            border-radius: 24px;
          }

          .pastel-hero {
            padding: 2.25rem 2rem;
            border-right: none;
            border-bottom: 1px solid rgba(235, 215, 228, 0.6);
          }

          .pastel-auth-wrapper {
            padding: 2.25rem 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default LoginPage;
