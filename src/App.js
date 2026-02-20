import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import List from './pages/List';
import Details from './pages/Details';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <nav>
        {!isLoggedIn ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        ) : (
          <>
            <Link to="/">Home</Link>
            <Link to="/list">Data List</Link>
            <button 
              onClick={() => setIsLoggedIn(false)} 
              style={{ marginLeft: 'auto', width: 'auto', padding: '8px 16px', backgroundColor: '#ef4444' }}
            >
              Logout
            </button>
          </>
        )}
      </nav>

      <div style={{ padding: '20px' }}>
        <Routes>
          {!isLoggedIn ? (
            <>
              <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
              <Route path="/signup" element={<Signup setIsLoggedIn={setIsLoggedIn} />} />
              <Route path="*" element={<Navigate to="/login" />} />
            </>
          ) : (
            <>
              <Route path="/" element={<Home />} />
              <Route path="/list" element={<List />} />
              <Route path="/details/:id" element={<Details />} />
              <Route path="*" element={<Navigate to="/" />} />
            </>
          )}
        </Routes>
      </div>
    </Router>
  );
}

export default App;