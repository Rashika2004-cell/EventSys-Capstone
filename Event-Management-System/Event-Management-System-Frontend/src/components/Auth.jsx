import React, { useState, useEffect } from 'react';
import axios from 'axios';

export const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Participant',
  });
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      if (isLogin) {
        const res = await axios.post('https://eventsys-capstone.onrender.com/api/auth/login', {
          email: formData.email,
          password: formData.password,
        });
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        window.location.href = '/events';
      } else {
        await axios.post('https://eventsys-capstone.onrender.com/api/auth/register', formData);
        setMessage('Registration successful! Please login now.');
        setIsLogin(true);
      }
    } catch (err) {
      setMessage(err.response?.data?.message || 'Authentication failed.');
    }
  };

  return (
    <div style={{ maxWidth: '420px', margin: '100px auto 40px', padding: '24px', border: '1px solid #ddd', borderRadius: '8px', background: '#fff' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '16px' }}>
        {isLogin ? 'Login to EventSys' : 'Create Account'}
      </h2>
      {message && <p style={{ color: 'crimson', textAlign: 'center' }}>{message}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {!isLogin && (
          <input
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            style={{ padding: '10px' }}
          />
        )}
        <input
          type="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
          style={{ padding: '10px' }}
        />
        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          required
          style={{ padding: '10px' }}
        />
        {!isLogin && (
          <select
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            style={{ padding: '10px' }}
          >
            <option value="Participant">Participant (Browse & Book Events)</option>
            <option value="EventOrganiser">EventOrganiser (Create & Manage Events)</option>
            <option value="SuperAdmin">SuperAdmin (Full System Access)</option>
          </select>
        )}
        <button type="submit" style={{ padding: '10px', background: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          {isLogin ? 'Login' : 'Register'}
        </button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '14px' }}>
        {isLogin ? "Don't have an account? " : 'Already have an account? '}
        <span
          onClick={() => setIsLogin(!isLogin)}
          style={{ color: '#007bff', cursor: 'pointer', textDecoration: 'underline' }}
        >
          {isLogin ? 'Register' : 'Login'}
        </span>
      </p>
    </div>
  );
};

export const EventReport = () => {
  const [report, setReport] = useState([]);

  useEffect(() => {
    axios.get('https://eventsys-capstone.onrender.com/api/auth/report')
      .then((res) => setReport(res.data))
      .catch((err) => console.error('Report error:', err));
  }, []);

  return (
    <div style={{ maxWidth: '900px', margin: '100px auto 40px', padding: '20px' }}>
      <h2>Event Capacity & Registration Report</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '16px' }}>
        <thead>
          <tr style={{ background: '#2c3e50', color: '#fff' }}>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Event Name</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Location</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Total Capacity</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Registered</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Remaining Seats</th>
          </tr>
        </thead>
        <tbody>
          {report.map((r) => (
            <tr key={r.id}>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{r.name}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{r.location}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{r.capacity}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{r.registeredCount}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{r.remainingCapacity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};