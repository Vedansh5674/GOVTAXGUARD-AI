import React, { useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const OTP = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const inputRefs = useRef([]);

  const handleChange = (index, value) => {
    // allow only numbers
    if (isNaN(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // simple auto-focus next
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // focus previous on backspace if current is empty
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleVerify = () => {
    const code = otp.join('');
    if (code === '123456') {
      const from = location.state?.from;
      if (from === 'forgot-password') {
        navigate('/reset-password');
      } else {
        navigate('/dashboard');
      }
    } else {
      setError('Invalid OTP. Hint: Use 123456');
    }
  };

  return (
    <div className="auth-container">
      <div className="header">
        <h1>Verify OTP</h1>
        <p>Enter the 6-digit code sent to your email</p>
      </div>
      
      <div className="otp-inputs">
        {otp.map((data, index) => (
          <input
            key={index}
            type="text"
            maxLength="1"
            className="otp-input"
            value={data}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            ref={(el) => (inputRefs.current[index] = el)}
          />
        ))}
      </div>
      
      {error && <div className="error-message" style={{textAlign: 'center', marginBottom: '1rem'}}>{error}</div>}
      
      <button onClick={handleVerify} className="btn-primary">Verify & Proceed</button>
    </div>
  );
};

export default OTP;
