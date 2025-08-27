import './signup.css';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!avatarFile) {
      setAvatarPreview(null);
      return;
    }
    const objectUrl = URL.createObjectURL(avatarFile);
    setAvatarPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [avatarFile]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) setAvatarFile(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();


    console.log('User signed up:', formData, avatarFile);

    setSuccess(true);
    setTimeout(() => navigate('/login'), 2000);
  };

  return (
    <div className="signup-container">
      <div className="signup">
        <form onSubmit={handleSubmit}>
          <h2>Create an account</h2>

          {/* Image box (clickable) */}
          <label htmlFor="file" style={{ width: '100%' }}>
            <img
              src={avatarPreview || '/avatar-removebg-preview.png'}
              alt=""
              style={{
                border:10,
                width: 60,
                height: 60,
                borderRadius: 10,
                objectFit: 'cover',
                opacity: 0.9
              }}
            />
            Upload an image
          </label>

          <input
            type="file"
            id="file"
            accept="image/*"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />

          <input
            type="text"
            placeholder="Username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />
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
          <button type="submit">Signup</button>
        </form>
      </div>

      {success && (
        <div className="success-message" aria-live="polite">
          ✅ Signup successful!!!
        </div>
      )}
    </div>
  );
};

export default Signup;