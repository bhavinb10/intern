// frontend/src/components/Signup.js
import React from 'react';

const Signup = ({ onSignup }) => {
  return (
    <div className="auth-form">
      <div className="form-group">
        <input 
          type="text" 
          placeholder="Full Name" 
          className="form-input"
          disabled
        />
      </div>
      <div className="form-group">
        <input 
          type="email" 
          placeholder="Email" 
          className="form-input"
          disabled
        />
      </div>
      <div className="form-group">
        <input 
          type="password" 
          placeholder="Password" 
          className="form-input"
          disabled
        />
      </div>
      <button 
        className="auth-submit-btn" 
        onClick={onSignup}
      >
        🚀 Create Account
      </button>
      <p className="auth-note">
        This is a demo - click to proceed
      </p>
    </div>
  );
};

export default Signup;