import React, { useEffect, useState } from 'react';
import './Register.css';
import { Link, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { register } from '../../redux/Slice/authSlice';
import toast from 'react-hot-toast';

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", address: "", image: "" });
  const dispatch = useDispatch();
  const { isLoading, users } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (users) {
      navigate('/');
    }
  }, [users, navigate]);

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password || !form.phone || !form.address) {
      return toast.error("All Fields Are Required...");
    }

    if (form.name.trim().length < 3) {
      return toast.error("Name must be at least 3 characters long.");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      return toast.error("Please enter a valid email address.");
    }

    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(form.phone)) {
      return toast.error("Please enter a valid 10-digit phone number.");
    }

    if (form.password.length < 6) {
      return toast.error("Password must be at least 6 characters long.");
    }

    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('email', form.email);
    formData.append('password', form.password);
    formData.append('phone', form.phone);
    formData.append('address', form.address);
    if (form.image) formData.append('image', form.image);

    const res = await dispatch(register(formData));

    if (res.meta.requestStatus === 'fulfilled') {
      toast.success("Successfully registered! Please log in. 🎉");
      navigate('/login');
      setForm({ name: "", email: "", password: "", phone: "", address: "", image: "" });
    } else {
      const errorMsg = typeof res.payload === 'string' ? res.payload : res.payload?.message || res.error?.message || "Registration failed";
      toast.error(errorMsg);
    }
  }

  return (
    <div className="auth-fullscreen">
      <div className="auth-overlay"></div>

      <div className="auth-modal-container animate-slide-up" style={{ maxWidth: '600px' }}>
        <div className="auth-modal glass-panel-light">

          <div className="auth-brand-center">
            <div className="brand-logo-circle">🍽️</div>
            <h2>Partner with Zomato</h2>
            <p>Grow your restaurant business with us.</p>
          </div>

          <form className="auth-form-v2" noValidate onSubmit={handleSubmit}>

            <div className="form-grid-2">
              <div className="input-group">
                <input id="reg-name" type="text" placeholder="Restaurant Name" name="name" value={form.name} onChange={handleInput} required />
              </div>

              <div className="input-group">
                <input id="reg-email" type="email" placeholder="Email Address" name="email" value={form.email} onChange={handleInput} required />
              </div>

              <div className="input-group">
                <input id="reg-password" type="password" placeholder="Password" name="password" value={form.password} onChange={handleInput} required />
              </div>

              <div className="input-group">
                <input id="reg-phone" type="tel" placeholder="Phone Number" name="phone" value={form.phone} onChange={handleInput} required />
              </div>
            </div>

            <div className="input-group">
              <input id="reg-address" type="text" placeholder="Complete Restaurant Address" name="address" value={form.address} onChange={handleInput} required />
            </div>

            <div className="input-group file-upload-group">
              <label htmlFor="reg-image">Upload Restaurant Logo (Optional)</label>
              <input id="reg-image" type="file" accept="image/*" name="image" onChange={(e) => setForm({ ...form, image: e.target.files[0] })} />
            </div>

            <div className="auth-actions">
              <label className="remember-me" style={{ fontSize: '13px' }}>
                <input type="checkbox" required />
                <span>I agree to the Terms of Service & Privacy Policy</span>
              </label>
            </div>

            <button type="submit" className="btn-primary auth-submit-btn" disabled={isLoading}>
              {isLoading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Already have an account?<Link to="/login">Sign in</Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Register