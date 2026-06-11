import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

function NotFound() {
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <div className="not-found-visual">
          <span className="visual-emoji">🍽️</span>
          <div className="visual-shadow"></div>
        </div>
        <h1 className="not-found-title">404</h1>
        <h2 className="not-found-subtitle">Oops! We can't find this page.</h2>
        <p className="not-found-text">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable. Let's get you back to some delicious food.
        </p>
        <Link to="/" className="not-found-btn">
          Go to Home
        </Link>
      </div>
    </div>
  )
}

export default NotFound;