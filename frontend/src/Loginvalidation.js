export default function validate(values) {
  const errs = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  if (!values.email) errs.email = 'Email is required';
  else if (!emailPattern.test(values.email)) errs.email = 'Invalid email';

  if (!values.password) errs.password = 'Password is required';
  else if (!passwordPattern.test(values.password)) errs.password = 'Password must be at least 8 characters and include uppercase, lowercase, number and special character';

  return errs;
}