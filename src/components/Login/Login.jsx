import React, { useEffect, useState } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { login, getMe } from "../../redux/Slice/authSlice";
import toast from "react-hot-toast";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const dispatch = useDispatch();
  const { isLoading, users } = useSelector((state) => state.auth);

  useEffect(() => {
    if (users) {
      navigate("/");
    }
  }, [users, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      return toast.error("All Fields Are Required...");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      return toast.error("Please enter a valid email address.");
    }

    if (form.password.length < 6) {
      return toast.error("Password must be at least 6 characters long.");
    }

    const res = await dispatch(
      login({
        email: form.email,
        password: form.password,
      }),
    );

    if (res.meta.requestStatus === "fulfilled") {
      await dispatch(getMe());
      toast.success("Successfully logged in! 🎉");
      navigate("/");
    } else {
      const errorMsg =
        typeof res.payload === "string"
          ? res.payload
          : res.payload?.message || res.error?.message || "Login failed";
      toast.error(errorMsg);
      setForm((prev) => ({ ...prev, password: "" }));
    }
  };

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="auth-fullscreen">
      <div className="auth-overlay"></div>

      <div className="auth-modal-container animate-slide-up">
        <div className="auth-modal glass-panel-light">

          <div className="auth-brand-center">
            <div className="brand-logo-circle">🍽️</div>
            <h2>Zomato</h2>
            <p>Your favorite food, delivered fast.</p>
          </div>

          <form className="auth-form-v2" noValidate onSubmit={handleSubmit}>
            <div className="input-group">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleInput}
                autoComplete="email"
                required
              />
            </div>

            <div className="input-group">
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleInput}
                autoComplete="current-password"
                required
              />
            </div>

            <div className="auth-actions">
              <label className="remember-me">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <a href="#" className="forgot-password">Forgot Password?</a>
            </div>

            <button type="submit" className="btn-primary auth-submit-btn" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              New to Zomato? <Link to="/register">Create an account</Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;
