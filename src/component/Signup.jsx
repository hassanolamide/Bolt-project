// src/components/Signup.jsx
import './signup.css';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { auth, db, storage } from '../firebase'; // adjust path if needed
import {
  createUserWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

const readFileAsDataURL = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => {
      reader.abort();
      reject(new Error('Problem reading file.'));
    };
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });

const Signup = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { username, email, password } = formData;

    try {
      // 1) Create auth user
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      const uid = user.uid;

      // Prepare avatar values
      let avatarURL = null;
      let avatarBase64 = null;

      // 2) Try uploading to Firebase Storage (if available)
      if (avatarFile) {
        try {
          const fileRef = storageRef(storage, `avatars/${uid}/${Date.now()}_${avatarFile.name}`);
          await uploadBytes(fileRef, avatarFile);
          avatarURL = await getDownloadURL(fileRef);
        } catch (uploadErr) {
          // If storage is not available or upload fails, fallback to Base64 in Firestore
          console.warn('Storage upload failed, falling back to storing base64 in Firestore:', uploadErr);
          try {
            avatarBase64 = await readFileAsDataURL(avatarFile); // e.g. "data:image/png;base64,...."
          } catch (readErr) {
            console.warn('Failed to read file as base64:', readErr);
            avatarBase64 = null;
          }
        }
      }

      // 3) Update auth profile
      await updateProfile(user, {
        displayName: username,
        photoURL: avatarURL || null
      });

      // 4) Create user document in Firestore
      const userDocRef = doc(db, 'users', uid);
      await setDoc(userDocRef, {
        uid,
        username,
        email,
        avatarURL: avatarURL || null,
        avatarBase64: avatarBase64 || null, // small profile pics only — optional
        createdAt: serverTimestamp()
      });

      // 5) success UI + redirect
      setSuccess(true);
      setLoading(false);

      // small delay so user can see success message
      setTimeout(() => navigate('/login'), 1400);
    } catch (err) {
      console.error('Signup error:', err);
      // user-friendly error mapping (common firebase codes)
      let message = err?.message || 'Something went wrong during signup.';
      if (err?.code) {
        switch (err.code) {
          case 'auth/email-already-in-use':
            message = 'That email is already in use.';
            break;
          case 'auth/invalid-email':
            message = 'Invalid email address.';
            break;
          case 'auth/weak-password':
            message = 'Password is too weak (min 6 characters).';
            break;
          default:
            message = err.message || message;
        }
      }
      setError(message);
      setLoading(false);
    }
  };

  return (
    <div className="signup-container">
      <div className="signup">
        <form onSubmit={handleSubmit}>
          <h2>Create an account</h2>

          {/* Image box (clickable) */}
          <label htmlFor="file" style={{ width: '100%', cursor: 'pointer' }}>
            <img
              src={avatarPreview || '/avatar-removebg-preview.png'}
              alt="avatar "
              style={{
                border: '2px solid #ddd',
                width: 60,
                height: 60,
                borderRadius: 10,
                objectFit: 'cover',
                opacity: 0.95,
                display: 'block',
                marginBottom: 8
              }}
            />
            <div>Upload an image</div>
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

          <button type="submit" disabled={loading}>
            {loading ? 'Signing up...' : 'Signup'}
          </button>

          {error && <p className="error-message" role="alert">{error}</p>}
        </form>
      </div>

      {success && (
        <div className="success-message" aria-live="polite">
          ✅ Signup successful...
        </div>
      )}
    </div>
  );
};

export default Signup;
