import React from "react";
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

export function InteractiveRating({ value = 0, onChange }) {
  const [selected, setSelected] = React.useState(value);
  const [hover, setHover] = React.useState(0);

  const handleClick = (star) => {
    setSelected(star);
    onChange?.(star);
  };

  return (
    <div className="rating-container">
      <label style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 'var(--font-medium)' }}>Interactive Rating</label>
      <div className="star-rating" role="radiogroup" aria-label="Rating">
        {[1,2,3,4,5].map(star => (
          <span
            key={star}
            className={`star ${((hover || selected) >= star) ? 'filled' : ''} ${hover === star ? 'hover' : ''}`}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            onClick={() => handleClick(star)}
            role="radio"
            aria-checked={selected === star}
            aria-label={`${star} star${star>1?'s':''}`}
          >
            ★
          </span>
        ))}
      </div>
      <div className="rating-text">
        {selected > 0 ? `You rated ${selected} out of 5 stars` : 'Click to rate'}
      </div>
    </div>
  );
}

export function DisplayRating({ value = 4.5 }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  const stars = [0,1,2,3,4].map(i => (i < full ? 'filled' : (i === full && half ? 'half' : '')));

  return (
    <div className="rating-container">
      <label style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 'var(--font-medium)' }}>Display Rating (4.5 stars)</label>
      <div className="star-rating display">
        {stars.map((cls, i) => (
          <span key={i} className={`star ${cls}`}>★</span>
        ))}
      </div>
      <div className="rating-text">{value} out of 5 stars</div>
    </div>
  );
}
