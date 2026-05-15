import React, { useState, useEffect } from 'react';
import { Mail, Phone, ArrowRight, ShieldCheck, UserPlus, LogIn, CheckCircle2 } from 'lucide-react';
import './Auth.css';

// Mock list of already existing accounts (phone numbers)
const EXISTING_ACCOUNTS = ['9876543210', '1234567890'];

const Auth = ({ onLoginSuccess }) => {
  const [isLoginMode, setIsLoginMode] = useState(false);
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Auto focus to next OTP input
  const handleOtpChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value !== '' && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (phone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone number');
      return;
    }
    
    setErrorMsg('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      // Check if user is trying to sign up but account already exists
      if (!isLoginMode && EXISTING_ACCOUNTS.includes(phone)) {
        setIsLoginMode(true);
        setErrorMsg('Account already exists. Please log in instead.');
        return;
      }
      setOtpSent(true);
    }, 800);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    const otpCode = otp.join('');
    if (otpCode.length < 4) return;
    
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess();
    }, 1000);
  };

  const handleGmailAuth = () => {
    setIsLoading(true);
    setTimeout(() => {
      onLoginSuccess();
    }, 1000);
  };

  // Reset states when switching modes
  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
    setPhone('');
    setOtpSent(false);
    setOtp(['', '', '', '']);
    setErrorMsg('');
  };

  return (
    <div className="auth-container animate-slide-up">
      <div className="auth-header">
        <div className="auth-logo-wrapper">
          <div className="auth-logo">🌱</div>
        </div>
        <h1 className="auth-title">EcoTrack</h1>
        <p className="auth-subtitle">
          {isLoginMode ? 'Welcome back! Ready to save the planet?' : 'Join our green community today.'}
        </p>
      </div>

      <div className="auth-card">
        <div className="auth-tabs">
          <button 
            className={`auth-tab ${!isLoginMode ? 'active' : ''}`}
            onClick={() => !isLoginMode ? null : toggleMode()}
          >
            <UserPlus size={18} />
            Sign Up
          </button>
          <button 
            className={`auth-tab ${isLoginMode ? 'active' : ''}`}
            onClick={() => isLoginMode ? null : toggleMode()}
          >
            <LogIn size={18} />
            Login
          </button>
        </div>

        <div className="auth-form-wrapper">
          {errorMsg && (
            <div className="auth-alert">
              <ShieldCheck size={18} />
              <span>{errorMsg}</span>
            </div>
          )}

          {!otpSent ? (
            <form onSubmit={handleSendOtp} className="auth-form">
              <div className="input-group">
                <label>Phone Number</label>
                <div className="input-with-icon">
                  <Phone size={20} className="input-icon" />
                  <input
                    type="tel"
                    placeholder="Enter your mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    maxLength={10}
                  />
                </div>
              </div>
              <button 
                type="submit" 
                className="btn-primary auth-submit"
                disabled={isLoading}
              >
                {isLoading ? <span className="loader"></span> : 'Send OTP'}
                {!isLoading && <ArrowRight size={18} />}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="auth-form animate-fade-in">
              <div className="input-group">
                <label>Verification Code</label>
                <p className="helper-text">We sent a code to +91 {phone}</p>
                <div className="otp-container">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      id={`otp-${i}`}
                      type="text"
                      maxLength={1}
                      className="otp-input"
                      value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                    />
                  ))}
                </div>
              </div>
              <button 
                type="submit" 
                className="btn-primary auth-submit"
                disabled={isLoading || otp.join('').length < 4}
              >
                {isLoading ? <span className="loader"></span> : 'Verify & Continue'}
                {!isLoading && <CheckCircle2 size={18} />}
              </button>
              <button 
                type="button" 
                className="btn-link"
                onClick={() => setOtpSent(false)}
              >
                Change phone number
              </button>
            </form>
          )}

          <div className="auth-divider">
            <span>or continue with</span>
          </div>

          <button 
            className="btn-gmail" 
            onClick={handleGmailAuth}
            disabled={isLoading}
          >
            <Mail size={18} />
            {isLoginMode ? 'Log in' : 'Sign up'} with Gmail
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
