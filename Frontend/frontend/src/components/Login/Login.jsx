import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MdCloseFullscreen } from "react-icons/md";
import axios from "axios";
import {
  API_BASE_URL,
  ROLE_STORAGE_KEY,
  TOKEN_STORAGE_KEY,
  USER_ID_STORAGE_KEY,
} from "../../api";
import "./Login.css";

const Login = ({ setShowLogin }) => {
  const [values, setValues] = useState({
    email: "",
    password: "",
    role: "learner",
  });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    setError(null);
    axios
      .post(`${API_BASE_URL}/login`, values)
      .then((res) => {
        const token = res.data?.["X-Token"];
        if (res.status === 200 && token) {
          localStorage.setItem(TOKEN_STORAGE_KEY, token);
          localStorage.setItem(ROLE_STORAGE_KEY, values.role);
          const userId = res.data?.[`${values.role}Id`];
          if (userId) {
            localStorage.setItem(USER_ID_STORAGE_KEY, userId);
          }
          if (typeof setShowLogin === "function") {
            setShowLogin(false);
          }
          navigate("/");
        } else {
          setError(res.data?.message || "Error occurred during login. Please try again.");
        }
      })
      .catch((err) => {
        const apiMessage = err?.response?.data?.message || err?.response?.data?.error;
        setError(apiMessage || "An error occurred. Please try again.");
      });
  };

  return (
    <div className="login-popup">
      <form onSubmit={handleSubmit} className="login-popup-container">
        <div className="login-popup-title">
          <h2>Login</h2>
          <MdCloseFullscreen onClick={() => setShowLogin?.(false)} />
        </div>
        <div className="login-popup-inputs">
          <select
            id="role"
            value={values.role}
            onChange={(e) => setValues({ ...values, role: e.target.value })}
            required
          >
            <option value="learner">Learner</option>
            <option value="expert">Expert</option>
            <option value="admin">Admin</option>
          </select>
          <input
            type="email"
            id="email"
            placeholder="Enter Email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            required
          />
          <input
            type="password"
            id="password"
            placeholder="Enter Password"
            value={values.password}
            onChange={(e) => setValues({ ...values, password: e.target.value })}
            required
          />
        </div>
        {error && <p className="error-message">{error}</p>}
        <button type="submit">Login</button>
        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing, I agree to the terms and conditions</p>
        </div>
        <p>
          Create a new account?{" "}
          <Link to="/register">
            <span>Click here</span>
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
