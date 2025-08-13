import React from 'react';

export default function Error404() {
  return (
    <div className="error-page-preview">
      <div className="error-page error-404">
        <div className="error-illustration">
          <div className="error-code">404</div>
          <div className="error-graphic"><span className="magnifying-glass">🔍</span><span className="question-mark">❓</span></div>
        </div>
        <div className="error-content">
          <h1>Oops! Page not found</h1>
          <p className="error-message">The page you're looking for seems to have vanished into thin air. Don't worry, it happens to the best of us!</p>
          <div className="error-suggestions">
            <h3>What can you do?</h3>
            <ul className="suggestion-list">
              <li>Check the URL for typos</li>
              <li>Go back to the previous page</li>
              <li>Visit our homepage</li>
              <li>Search for what you need</li>
            </ul>
          </div>
          <div className="error-search">
            <h3>Search our site</h3>
            <form className="search-form" onSubmit={(e)=>{e.preventDefault(); window.performErrorPageSearch && window.performErrorPageSearch(e.nativeEvent);}}>
              <input type="text" placeholder="What are you looking for?" className="search-input" />
              <button type="submit" className="btn btn-primary">Search</button>
            </form>
          </div>
          <div className="error-actions">
            <button className="btn btn-primary" onClick={()=> window.goHome && window.goHome()}>Go to Homepage</button>
            <button className="btn btn-secondary" onClick={()=> window.goBack && window.goBack()}>Go Back</button>
            <button className="btn btn-outline" onClick={()=> window.reportBrokenLink && window.reportBrokenLink()}>Report Broken Link</button>
          </div>
          <div className="popular-pages">
            <h3>Popular pages you might be looking for:</h3>
            <div className="popular-links">
              <a href="#" className="popular-link"><span className="link-icon">🏠</span><span>Dashboard</span></a>
              <a href="#" className="popular-link"><span className="link-icon">🛒</span><span>Products</span></a>
              <a href="#" className="popular-link"><span className="link-icon">📊</span><span>Analytics</span></a>
              <a href="#" className="popular-link"><span className="link-icon">💳</span><span>Billing</span></a>
              <a href="#" className="popular-link"><span className="link-icon">❓</span><span>Help Center</span></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


