export default  function validate(values) {
  const errs = {};
  const namePattern = /^[A-Za-z\s]{2,50}$/; // only letters and spaces, 2-50 chars
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;

  if (!values.name) errs.name = 'Name is required';
  else if (!namePattern.test(values.name)) errs.name = 'Name must be 2–50 characters and contain only letters and spaces';

  if (!values.email) errs.email = 'Email is required';
  else if (!emailPattern.test(values.email)) errs.email = 'Invalid email';

  if (!values.password) errs.password = 'Password is required';
  else if (!passwordPattern.test(values.password)) errs.password = 'Password must be at least 8 characters and include uppercase, lowercase, number and special character';

  return errs;
}