// src/App.jsx
import React, { useState } from 'react';

function App() {
  const [isRegistering, setIsRegistering] = useState(true);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [registeredUsers, setRegisteredUsers] = useState([]);

  const handleRegisterChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setMessage('❌ Passwords do not match!');
      return;
    }

    // Check if user already exists
    const existingUser = registeredUsers.find(user => user.email === formData.email);
    if (existingUser) {
      setMessage('❌ User already exists!');
      return;
    }

    const newUser = {
      fullName: formData.fullName,
      email: formData.email,
      password: formData.password,
    };

    setRegisteredUsers([...registeredUsers, newUser]);
    setMessage(`✅ User ${formData.fullName} registered! You can now log in.`);
    setFormData({ fullName: '', email: '', password: '', confirmPassword: '' });
    setIsRegistering(false); // Switch to login
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const foundUser = registeredUsers.find(
      user =>
        user.email === loginData.email &&
        user.password === loginData.password
    );

    if (foundUser) {
      setMessage(`✅ Welcome back, ${foundUser.fullName}!`);
    } else {
      setMessage('❌ Invalid email or password.');
    }

    setLoginData({ email: '', password: '' });
  };

  return (
    <div style={{ maxWidth: '400px', margin: '30px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center' }}>{isRegistering ? 'Register' : 'Login'}</h2>

      {isRegistering ? (
        <form onSubmit={handleRegister}>
          <label>Full Name:</label>
          <input type="text" name="fullName" value={formData.fullName} onChange={handleRegisterChange} required />

          <label>Email:</label>
          <input type="email" name="email" value={formData.email} onChange={handleRegisterChange} required />

          <label>Password:</label>
          <input type="password" name="password" value={formData.password} onChange={handleRegisterChange} required />

          <label>Confirm Password:</label>
          <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleRegisterChange} required />

          <button type="submit" style={{ marginTop: '10px', width: '100%' }}>Register</button>
        </form>
      ) : (
        <form onSubmit={handleLogin}>
          <label>Email:</label>
          <input type="email" name="email" value={loginData.email} onChange={handleLoginChange} required />

          <label>Password:</label>
          <input type="password" name="password" value={loginData.password} onChange={handleLoginChange} required />

          <button type="submit" style={{ marginTop: '10px', width: '100%' }}>Login</button>
        </form>
      )}

      <button
        onClick={() => {
          setIsRegistering(!isRegistering);
          setMessage('');
        }}
        style={{ marginTop: '10px', width: '100%', backgroundColor: '#eee', border: 'none', padding: '10px' }}
      >
        {isRegistering ? 'Already have an account? Login' : "Don't have an account? Register"}
      </button>

      {message && (
        <p style={{ marginTop: '15px', textAlign: 'center', color: message.includes('❌') ? 'red' : 'green' }}>
          {message}
        </p>
      )}
    </div>
  );
}

export default App;




