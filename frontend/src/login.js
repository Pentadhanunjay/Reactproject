import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import validate from './Loginvalidation';
import axios from 'axios';

function Login() {
  const [values, setValues] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleInput = (event) => {
    setValues({
      ...values,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate(values);
    setErrors(validationErrors);

    // ✅ Single correct validation check
    if (Object.keys(validationErrors).length === 0) {
      axios
        .post('http://localhost:8081/login', values)
        .then((res) => {
          console.log("Login success:", res.data);
          if (res.data.success) {
            navigate('/home'); // redirect to dashboard or home page
          } else {
            alert("No records found. Please register");

          }
        })
        .catch((err) => {
          console.error("Login error:", err);
          alert("Invalid email or password");
        });
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center bg-primary vh-100">
      <div className="bg-white p-4 rounded w-25">
        <h3 className="text-center mb-3">Login</h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label><strong>Email</strong></label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter Your Email"
              value={values.email}
              onChange={handleInput}
            />
            {errors.email && <div className="text-danger">{errors.email}</div>}
          </div>

          <div className="mb-3">
            <label><strong>Password</strong></label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter Password"
              value={values.password}
              onChange={handleInput}
            />
            {errors.password && <div className="text-danger">{errors.password}</div>}
          </div>

          <button type="submit" className="btn btn-success w-100">
            <strong>Login</strong>
          </button>

          <p className="mt-2">You agree to our terms and conditions</p>

          <Link
            to="/signup"
            className="btn btn-light w-100 text-decoration-none"
          >
            <strong>Register</strong>
          </Link>
        </form>
      </div>
    </div>
  );
}

export default Login;
