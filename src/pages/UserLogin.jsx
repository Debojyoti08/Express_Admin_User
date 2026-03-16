import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const API = 'http://localhost:3000/api/user';

function UserLogin() {
  const [step, setStep] = useState(1); // 1 = enter mobile, 2 = enter OTP
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch(`${API}/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile }),
      });
      const data = await res.json();
      if (res.ok) {
        setStep(2);
      } else {
        setError(data.message || 'Failed to send OTP');
      }
    } catch {
      setError('Network error. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch(`${API}/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile, otp }),
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', 'user');
        navigate('/dashboard');
      } else {
        setError(data.message || 'Invalid OTP');
      }
    } catch {
      setError('Network error. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-icon user-icon">👤</div>
        <h1 className="auth-title">User Login</h1>
        <p className="auth-subtitle">
          {step === 1 ? 'Enter your mobile number to receive OTP' : `OTP sent to ${mobile}`}
        </p>

        {error && <div className="auth-error">{error}</div>}

        {step === 1 ? (
          <form onSubmit={handleSendOtp} className="auth-form">
            <div className="form-group">
              <label>Mobile Number</label>
              <input
                type="tel"
                placeholder="+91 9876543210"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? <span className="spinner" /> : 'Send OTP'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="auth-form">
            <div className="form-group">
              <label>Enter OTP</label>
              <input
                type="text"
                placeholder="• • • • • •"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={6}
                required
                className="otp-input"
              />
            </div>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? <span className="spinner" /> : 'Verify & Login'}
            </button>
            <button type="button" className="btn-ghost" onClick={() => { setStep(1); setOtp(''); setError(''); }}>
              ← Change Number
            </button>
          </form>
        )}

        <div className="auth-divider" />
        <p className="auth-link-text">
          Don't have an account? <Link to="/signup">Sign up here →</Link>
        </p>
        <p className="auth-link-text" style={{ marginTop: '8px' }}>
          Are you an admin? <Link to="/admin/login">Admin Login →</Link>
        </p>
      </div>
    </div>
  );
}

export default UserLogin;
