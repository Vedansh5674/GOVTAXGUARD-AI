import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your email address.');
      return;
    }
    // Simulate sending OTP and redirecting to OTP verification
    navigate('/otp', { state: { from: 'forgot-password' } });
  };

  return (
    <div className="auth-container">
      <div className="header">
        <h1>Forgot Password</h1>
        <p>We'll send you an OTP to reset your password</p>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input 
            type="email" 
            id="email" 
            className="form-control" 
            placeholder="john@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        {error && <div className="error-message">{error}</div>}
        <button type="submit" className="btn-primary">Send OTP</button>
        <div className="text-center" style={{marginTop: '1.5rem', fontSize: '0.9rem'}}>
          Remembered your password? <Link to="/login" style={{color: 'var(--primary-color)',textDecoration:'none'}}>Back to Login</Link>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassword;
