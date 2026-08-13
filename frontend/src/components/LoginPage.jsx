import React, { useState } from 'react';
import {
  Building2,
  Eye,
  EyeOff,
  Shield,
  User,
  Lock,
  AlertCircle,
  Briefcase,
  HardHat
} from 'lucide-react';

const CREDENTIALS = [
  { username: 'admin',    password: 'admin@123',  role: 'admin',    name: 'Rajesh Sharma',   designation: 'Super Admin' },
  { username: 'employee', password: 'emp@123',    role: 'employee', name: 'Amit Deshmukh',   designation: 'Site Engineer' },
];

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      const match = CREDENTIALS.find(
        c => c.username === username.trim().toLowerCase() && c.password === password
      );
      if (match) {
        onLogin({ role: match.role, name: match.name, designation: match.designation, username: match.username });
      } else {
        setError('Invalid username or password. Please try again.');
        setLoading(false);
      }
    }, 700);
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      fontFamily: "'Inter', 'Segoe UI', sans-serif"
    }}>

      {/* ── Left Branding Panel ── */}
      <div style={{
        flex: '0 0 45%',
        background: 'linear-gradient(145deg, #0A1628 0%, #0F2A4A 40%, #00A389 100%)',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
        padding: '60px 48px', position: 'relative', overflow: 'hidden'
      }}>
        {/* Decorative circles */}
        <div style={{
          position: 'absolute', width: '400px', height: '400px', borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.06)', top: '-100px', left: '-100px', pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute', width: '300px', height: '300px', borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.06)', bottom: '-60px', right: '-60px', pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute', width: '200px', height: '200px', borderRadius: '50%',
          background: 'rgba(0,163,137,0.12)', bottom: '120px', right: '-40px', pointerEvents: 'none'
        }} />

        {/* Logo */}
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', marginBottom: '48px' }}>
          <div style={{
            width: '72px', height: '72px', borderRadius: '20px',
            background: 'linear-gradient(135deg, #00A389, #00C6A7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 20px', boxShadow: '0 12px 40px rgba(0,163,137,0.4)'
          }}>
            <Building2 size={36} color="#fff" />
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: '900', color: '#FFFFFF', margin: '0 0 6px', letterSpacing: '-0.5px' }}>
            BuildSure 360
          </h1>
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', margin: 0, fontWeight: '500' }}>
            Construction ERP Management System
          </p>
        </div>

        {/* Feature Pills */}
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '14px', width: '100%', maxWidth: '320px' }}>
          {[
            { icon: HardHat,   label: 'Project Tracking',     sub: 'Monitor site progress in real-time' },
            { icon: Briefcase, label: 'HR Management',         sub: 'Payroll, attendance & leave' },
            { icon: Shield,    label: 'Admin Control Panel',   sub: 'Full access to all modules' },
          ].map(f => {
            const Icon = f.icon;
            return (
              <div key={f.label} style={{
                display: 'flex', alignItems: 'center', gap: '14px',
                background: 'rgba(255,255,255,0.07)', borderRadius: '14px',
                border: '1px solid rgba(255,255,255,0.1)', padding: '14px 18px',
                backdropFilter: 'blur(8px)'
              }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '10px',
                  background: 'rgba(0,163,137,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                }}>
                  <Icon size={18} color="#00C6A7" />
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: '#FFFFFF' }}>{f.label}</div>
                  <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.55)', marginTop: '2px' }}>{f.sub}</div>
                </div>
              </div>
            );
          })}
        </div>

        <p style={{
          position: 'relative', zIndex: 1, marginTop: '48px',
          fontSize: '11px', color: 'rgba(255,255,255,0.3)', fontWeight: '500'
        }}>
          © 2026 BuildSure Technologies. All rights reserved.
        </p>
      </div>

      {/* ── Right Login Form Panel ── */}
      <div style={{
        flex: 1, background: '#F8FAFC',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
        padding: '48px 64px'
      }}>
        <div style={{ width: '100%', maxWidth: '400px' }}>

          {/* Form Header */}
          <div style={{ marginBottom: '36px' }}>
            <h2 style={{ fontSize: '26px', fontWeight: '900', color: '#0F172A', margin: '0 0 8px', letterSpacing: '-0.3px' }}>
              Welcome back 👋
            </h2>
            <p style={{ fontSize: '14px', color: '#64748B', margin: 0, fontWeight: '500' }}>
              Sign in to your BuildSure account to continue
            </p>
          </div>

          {/* Demo Hint Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '28px' }}>
            {[
              { role: 'Admin', user: 'admin', pass: 'admin@123', color: '#7C3AED', bg: '#F5F3FF', border: '#DDD6FE' },
              { role: 'Employee', user: 'employee', pass: 'emp@123', color: '#0070B8', bg: '#EFF6FF', border: '#BFDBFE' },
            ].map(hint => (
              <button
                key={hint.role}
                onClick={() => { setUsername(hint.user); setPassword(hint.pass); setError(''); }}
                style={{
                  background: hint.bg, border: `1px solid ${hint.border}`, borderRadius: '12px',
                  padding: '12px', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s'
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                <div style={{ fontSize: '10px', fontWeight: '700', color: hint.color, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>
                  {hint.role} Login
                </div>
                <div style={{ fontSize: '11px', color: '#475569', fontWeight: '500' }}>
                  <span style={{ fontWeight: '700', color: '#0F172A' }}>{hint.user}</span> / {hint.pass}
                </div>
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

            {/* Username */}
            <div>
              <label style={{ fontSize: '13px', fontWeight: '600', color: '#334155', display: 'block', marginBottom: '7px' }}>
                Username
              </label>
              <div style={{ position: 'relative' }}>
                <User size={16} style={{
                  position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
                  color: '#94A3B8', pointerEvents: 'none'
                }} />
                <input
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={e => { setUsername(e.target.value); setError(''); }}
                  autoComplete="username"
                  style={{
                    width: '100%', padding: '12px 14px 12px 42px', borderRadius: '12px',
                    border: `1px solid ${error ? '#FCA5A5' : '#CBD5E1'}`,
                    fontSize: '14px', fontWeight: '500', color: '#0F172A',
                    background: '#FFFFFF', outline: 'none', boxSizing: 'border-box',
                    transition: 'border-color 0.2s'
                  }}
                  onFocus={e => e.target.style.borderColor = '#00A389'}
                  onBlur={e => e.target.style.borderColor = error ? '#FCA5A5' : '#CBD5E1'}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ fontSize: '13px', fontWeight: '600', color: '#334155', display: 'block', marginBottom: '7px' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{
                  position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
                  color: '#94A3B8', pointerEvents: 'none'
                }} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(''); }}
                  autoComplete="current-password"
                  style={{
                    width: '100%', padding: '12px 44px 12px 42px', borderRadius: '12px',
                    border: `1px solid ${error ? '#FCA5A5' : '#CBD5E1'}`,
                    fontSize: '14px', fontWeight: '500', color: '#0F172A',
                    background: '#FFFFFF', outline: 'none', boxSizing: 'border-box',
                    transition: 'border-color 0.2s'
                  }}
                  onFocus={e => e.target.style.borderColor = '#00A389'}
                  onBlur={e => e.target.style.borderColor = error ? '#FCA5A5' : '#CBD5E1'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(p => !p)}
                  style={{
                    position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', cursor: 'pointer', color: '#94A3B8', padding: '4px'
                  }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                background: '#FEF2F2', border: '1px solid #FCA5A5', borderRadius: '10px', padding: '11px 14px'
              }}>
                <AlertCircle size={15} color="#EF4444" />
                <span style={{ fontSize: '13px', color: '#DC2626', fontWeight: '500' }}>{error}</span>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !username || !password}
              style={{
                width: '100%', padding: '14px', borderRadius: '12px', border: 'none',
                background: loading || !username || !password
                  ? '#CBD5E1'
                  : 'linear-gradient(135deg, #00A389 0%, #0070B8 100%)',
                color: '#FFFFFF', fontWeight: '700', fontSize: '15px',
                cursor: loading || !username || !password ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s',
                boxShadow: loading || !username || !password ? 'none' : '0 6px 20px rgba(0,163,137,0.35)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
              }}
            >
              {loading ? (
                <>
                  <div style={{
                    width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.4)',
                    borderTopColor: '#fff', borderRadius: '50%',
                    animation: 'spin 0.7s linear infinite'
                  }} />
                  Signing in...
                </>
              ) : 'Sign In'}
            </button>
          </form>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
