import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const { login, register, error, clearError } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    setPasswordError('');

    // Validate passwords match for registration
    if (isRegistering && password !== confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }

    // Validate password length for registration
    if (isRegistering && password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      if (isRegistering) {
        await register(email, password);
      } else {
        await login(email, password);
      }
    } catch (error) {
      console.error('Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    clearError();
    setPasswordError('');
    setIsRegistering(!isRegistering);
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-icon">🎫</div>
          <h2>{isRegistering ? 'Create Account' : 'Event Dashboard'}</h2>
          <p className="login-subtitle">
            {isRegistering 
              ? 'Register to start managing your events' 
              : 'Sign in to manage your events'}
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
              disabled={loading}
              className={error ? 'input-error' : ''}
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder={isRegistering ? 'Create a password (min 6 chars)' : 'Enter your password'}
              disabled={loading}
              className={(error || passwordError) ? 'input-error' : ''}
            />
            {isRegistering && (
              <small className="password-hint">Password must be at least 6 characters</small>
            )}
          </div>

          {isRegistering && (
            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                placeholder="Confirm your password"
                disabled={loading}
                className={passwordError ? 'input-error' : ''}
              />
            </div>
          )}
          
          {(error || passwordError) && (
            <div className="error-message">
              {error || passwordError}
            </div>
          )}
          
          <button 
            type="submit" 
            className={`login-button ${loading ? 'loading' : ''}`}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                {isRegistering ? 'Creating Account...' : 'Signing in...'}
              </>
            ) : (
              isRegistering ? 'Create Account' : 'Sign In'
            )}
          </button>
        </form>
        
        <div className="login-footer">
          <button 
            type="button"
            className="toggle-mode-button"
            onClick={toggleMode}
            disabled={loading}
          >
            {isRegistering 
              ? 'Already have an account? Sign In' 
              : "Don't have an account? Register"}
          </button>
          
          {!isRegistering && (
            <div className="demo-credentials">
              <p className="demo-label">Or use demo account:</p>
              <button 
                type="button"
                className="demo-button"
                onClick={() => {
                  setEmail('demo@example.com');
                  setPassword('demo123456');
                }}
                disabled={loading}
              >
                🔑 Use Demo Credentials
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;