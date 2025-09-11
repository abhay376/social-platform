import React, { useState } from 'react';
import axios from 'axios';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [isLogin, setIsLogin] = useState(true);

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const url = isLogin ? 'login' : 'register';
    const res = await axios.post(`http://localhost:5000/api/auth/${url}`, form);
    alert(res.data.message);
    if (isLogin) {
      localStorage.setItem('user', JSON.stringify(res.data));
      window.location.href = '/home';
    } else {
      setIsLogin(true); // Switch to login after register
    }
  } catch (err) {
  console.error("Full error:", err);  // ← This will show the real issue
  alert(err.response?.data?.error || 'Registration failed');
}
};

  return (
    <div className="login">
      <h2>{isLogin ? 'Login' : 'Register'}</h2>
      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <input
            placeholder="Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
            style={inputStyle}
          />
        )}
        <input
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
          required
          style={inputStyle}
        />
        <input
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
          required
          style={inputStyle}
        />
        <button type="submit" style={buttonStyle}>
          {isLogin ? 'Login' : 'Register'}
        </button>
      </form>
      <p>
        <button onClick={() => setIsLogin(!isLogin)} style={linkStyle}>
          {isLogin ? 'Need an account? Register' : 'Already have an account? Login'}
        </button>
      </p>
    </div>
  );
}

const inputStyle = {
  display: 'block',
  width: '100%',
  padding: '10px',
  margin: '10px 0',
  border: '1px solid #ccc',
  borderRadius: '4px',
  fontSize: '16px'
};

const buttonStyle = {
  padding: '10px 20px',
  backgroundColor: '#007BFF',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '16px'
};

const linkStyle = {
  background: 'none',
  border: 'none',
  color: '#007BFF',
  cursor: 'pointer',
  fontSize: '14px',
  textDecoration: 'underline'
};
