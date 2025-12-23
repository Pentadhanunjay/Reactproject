import React from 'react';
import Login from './login';    // path is correct
import Signup from './signup';  // import Signup component
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './Home';    // import Home component

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<h2>Welcome to the Home Page</h2>} />
      </Routes>
    </Router>
  );
}

export default App;