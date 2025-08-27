import './Login.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// ---- Mock login (replace with your real API call) ----
const mockLogin = ({ email, password }) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      // Demo: accept only this pair. Change to your logic/API.
      if (email === 'hassanazolamide@gmail.com' && password === '123456') {
        resolve({ ok: true, userId: 'abc123' });
      } else {
        reject({ code: 'INVALID_CREDENTIALS' });
      }
    }, 1200); 
  });

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await mockLogin(formData);          
      navigate('/');                      
    } catch (err) {
      if (err?.code === 'INVALID_CREDENTIALS') {
        setError('Wrong email or password');
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login">
      <form onSubmit={handleSubmit}>
        <h2>Welcome Back,</h2>

        <input
          type="email"
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          placeholder="Password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        {error && <p className="error">{error}</p>}

        <button type="submit" disabled={loading} aria-busy={loading}>
          {loading ? 'Loading...' : 'Login'}
        </button>
      </form>
    </div>
  );
};

export default Login;