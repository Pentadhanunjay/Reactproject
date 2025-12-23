import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import validate from './Signupvalidation';
import axios from 'axios';

function Signup() {
  const [values, setValues] = useState({
    name: '',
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

    // ✅ Only one correct validation check
    if (Object.keys(validationErrors).length === 0) {
      axios
        .post('http://localhost:8081/signup', values)
        .then((res) => {
          console.log("Signup success:", res.data);
          navigate('/'); // redirect to login
        })
        .catch((err) => {
          console.error("Signup error:", err);
        });
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center bg-primary vh-100">
      <div className="bg-white p-4 rounded w-25">
        <h2>Sign-Up</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label><strong>Name</strong></label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter Your Name"
              value={values.name}
              onChange={handleInput}
            />
            {errors.name && <div className="text-danger">{errors.name}</div>}
          </div>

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
            <strong>Sign-Up</strong>
          </button>

          <p className="mt-2">You agree to our terms and conditions</p>

          <Link to="/" className="btn btn-light w-100 text-decoration-none">
            <strong>Login</strong>
          </Link>
        </form>
      </div>
    </div>
  );
}

export default Signup;
