import { useState } from 'react';
import './Login.css';
import { useNavigate } from 'react-router-dom';
export default function Login() {
  const [userMail, setUserMail] = useState('');
  const [userPassword, setUserPassword] = useState('');
  const navigate = useNavigate();
  function onHandleMail(event) {
    setUserMail(event.target.value);
  }
  function onHandlePassword(event) {
    setUserPassword(event.target.value);
  }
  function onLoginSubmit() {
    if (userMail && userPassword) {
      localStorage.setItem('isLoggedIn', 'true');
      alert('Login successful!');
      navigate('/');
    } else {
      alert('Please enter email and password');
    }
  }
  return (
    <div className="auth-container">
      <h2>Login</h2>
      <div className="auth-field">
        <label>Enter Your Mail ID</label>
        <input type="email" onChange={onHandleMail} value={userMail} />
      </div>
      <div className="auth-field">
        <label>Enter Your Password</label>
        <input
          type="password"
          onChange={onHandlePassword}
          value={userPassword}
        />
      </div>
      <button className="auth-btn" onClick={onLoginSubmit}>
        Login
      </button>
    </div>
  );
}
