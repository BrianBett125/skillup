import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MdCloseFullscreen } from "react-icons/md";
import axios from "axios";
import { API_BASE_URL } from "../../api";
import "./Register.css";

const INITIAL_VALUES = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  password2: "",
  role: "learner",
  paymentMethod: "mpesa",
  mpesaNumber: "",
  bankName: "cooperative",
  bankAccountNumber: "",
};

const Register = ({ setShowLogin }) => {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const buildPayload = () => {
    const base = {
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      password: values.password,
      password2: values.password2,
      role: values.role,
    };

    if (values.role !== "expert") {
      return base;
    }

    if (values.paymentMethod === "bank") {
      return {
        ...base,
        paymentMethod: "bank",
        bankName: values.bankName,
        bankAccountNumber: values.bankAccountNumber.trim(),
      };
    }

    return {
      ...base,
      paymentMethod: "mpesa",
      mpesaNumber: values.mpesaNumber.trim(),
    };
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError(null);

    if (values.password !== values.password2) {
      setError("Passwords do not match");
      return;
    }

    axios
      .post(`${API_BASE_URL}/register`, buildPayload())
      .then((res) => {
        if (res.status === 201 && (res.data?.learnerId || res.data?.expertId)) {
          setValues(INITIAL_VALUES);
          if (typeof setShowLogin === "function") {
            setShowLogin(false);
          }
          navigate("/login");
        } else {
          setError(res.data?.message || res.data?.error || "Error occurred during registration");
        }
      })
      .catch((err) => {
        const apiMessage = err?.response?.data?.error || err?.response?.data?.message;
        setError(apiMessage || "An error occurred. Please try again.");
      });
  };

  return (
    <div className="login-popup">
      <form onSubmit={handleSubmit} className="login-popup-container">
        <div className="login-popup-title">
          <h2>Register</h2>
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
          </select>
          <input
            type="text"
            id="first-name"
            placeholder="First Name"
            value={values.firstName}
            onChange={(e) => setValues({ ...values, firstName: e.target.value })}
            required
          />
          <input
            type="text"
            id="last-name"
            placeholder="Last Name"
            value={values.lastName}
            onChange={(e) => setValues({ ...values, lastName: e.target.value })}
            required
          />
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
          <input
            type="password"
            id="password2"
            placeholder="Confirm Password"
            value={values.password2}
            onChange={(e) => setValues({ ...values, password2: e.target.value })}
            required
          />
          {values.role === "expert" && (
            <>
              <select
                id="payment-method"
                value={values.paymentMethod}
                onChange={(e) => setValues({ ...values, paymentMethod: e.target.value })}
                required
              >
                <option value="mpesa">M-Pesa</option>
                <option value="bank">Bank</option>
              </select>
              {values.paymentMethod === "mpesa" ? (
                <input
                  type="text"
                  id="mpesa-number"
                  placeholder="M-Pesa Number"
                  value={values.mpesaNumber}
                  onChange={(e) => setValues({ ...values, mpesaNumber: e.target.value })}
                  required
                />
              ) : (
                <>
                  <select
                    id="bank-name"
                    value={values.bankName}
                    onChange={(e) => setValues({ ...values, bankName: e.target.value })}
                    required
                  >
                    <option value="cooperative">Cooperative</option>
                    <option value="absa">ABSA</option>
                    <option value="kcb">KCB</option>
                    <option value="equity">Equity</option>
                  </select>
                  <input
                    type="text"
                    id="bank-account-number"
                    placeholder="Bank Account Number"
                    value={values.bankAccountNumber}
                    onChange={(e) =>
                      setValues({ ...values, bankAccountNumber: e.target.value })
                    }
                    required
                  />
                </>
              )}
            </>
          )}
        </div>
        {error && <p className="error-message">{error}</p>}
        <button type="submit">Register</button>

        <p>
          Already have an account?{" "}
          <Link to="/login">
            <span>Click here</span>
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
