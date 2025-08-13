import React, { useEffect, useRef, useState } from 'react';

export default function TouchControls() {
  // Swipe demo state and refs to mirror index.html behavior
  const [currentIndex, setCurrentIndex] = useState(0);
  const swipeRef = useRef(null);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const isSwipingRef = useRef(false);

  useEffect(() => {
    // Initialize slider values visually if needed
    const update = (sliderId, labelId) => {
      const slider = document.getElementById(sliderId);
      const label = document.getElementById(labelId);
      if (slider && label) label.textContent = slider.value;
    };
    update('volume-slider-react', 'volume-value-react');
    update('brightness-slider-react', 'brightness-value-react');
  }, []);

  // Swipe interactions
  useEffect(() => {
    const el = swipeRef.current;
    if (!el) return;

    function handleStart(e) {
      const point = e.touches ? e.touches[0] : e;
      startXRef.current = point.clientX;
      startYRef.current = point.clientY;
      isSwipingRef.current = true;
    }

    function handleMove(e) {
      if (!isSwipingRef.current) return;
      const point = e.touches ? e.touches[0] : e;
      const dx = point.clientX - startXRef.current;
      const dy = point.clientY - startYRef.current;
      if (Math.abs(dy) > Math.abs(dx)) {
        // vertical cancel
        isSwipingRef.current = false;
      }
    }

    function handleEnd(e) {
      if (!isSwipingRef.current) return;
      const point = (e.changedTouches && e.changedTouches[0]) || e;
      const dx = point.clientX - startXRef.current;
      const threshold = 50;
      if (Math.abs(dx) > threshold) {
        if (dx > 0) goTo(currentIndex - 1);
        else goTo(currentIndex + 1);
      }
      isSwipingRef.current = false;
    }

    el.addEventListener('mousedown', handleStart);
    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseup', handleEnd);
    el.addEventListener('mouseleave', handleEnd);
    el.addEventListener('touchstart', handleStart, { passive: true });
    el.addEventListener('touchmove', handleMove, { passive: true });
    el.addEventListener('touchend', handleEnd);

    function onKey(e) {
      if (!el.contains(document.activeElement)) return;
      if (e.key === 'ArrowLeft') goTo(currentIndex - 1);
      else if (e.key === 'ArrowRight' || e.key === ' ') goTo(currentIndex + 1);
    }
    document.addEventListener('keydown', onKey);

    return () => {
      el.removeEventListener('mousedown', handleStart);
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseup', handleEnd);
      el.removeEventListener('mouseleave', handleEnd);
      el.removeEventListener('touchstart', handleStart);
      el.removeEventListener('touchmove', handleMove);
      el.removeEventListener('touchend', handleEnd);
      document.removeEventListener('keydown', onKey);
    };
  }, [currentIndex]);

  function goTo(index) {
    const total = 3;
    let next = index;
    if (next < 0) next = total - 1;
    if (next >= total) next = 0;
    setCurrentIndex(next);
    if (window.showToast) window.showToast('info', 'Swipe Navigation', `Card ${next + 1} of ${3}`);
  }

  return (
    <div className="touch-controls-demo">
      <div className="touch-section">
        <h3 className="touch-section-title">Minimum Touch Targets (44px)</h3>
        <div className="touch-targets-grid">
          <button className="touch-btn small-target">❌ Too Small</button>
          <button className="touch-btn optimal-target">✅ Optimal Size</button>
          <button className="touch-btn large-target">✅ Large Target</button>
        </div>
        <p className="touch-note">Touch targets should be at least 44px × 44px for optimal usability</p>
      </div>

      <div className="touch-section">
        <h3 className="touch-section-title">Touch-Optimized Sliders</h3>
        <div className="touch-sliders">
          <div className="slider-group">
            <label className="slider-label">Volume: <span id="volume-value-react">50</span>%</label>
            <div className="touch-slider">
              <input type="range" id="volume-slider-react" min="0" max="100" defaultValue="50" className="touch-range" onInput={(e)=>{const el=document.getElementById('volume-value-react'); if(el) el.textContent=e.target.value;}} />
            </div>
          </div>
          <div className="slider-group">
            <label className="slider-label">Brightness: <span id="brightness-value-react">75</span>%</label>
            <div className="touch-slider">
              <input type="range" id="brightness-slider-react" min="0" max="100" defaultValue="75" className="touch-range" onInput={(e)=>{const el=document.getElementById('brightness-value-react'); if(el) el.textContent=e.target.value;}} />
            </div>
          </div>
        </div>
      </div>

      <div className="touch-section">
        <h3 className="touch-section-title">Swipe Gestures</h3>
        <div
          className="swipe-demo"
          id="swipe-demo-react"
          tabIndex={0}
          role="region"
          aria-label="Swipe demo cards"
          aria-describedby="swipe-instructions-react"
          ref={swipeRef}
        >
          {[0,1,2].map((i) => (
            <div
              key={i}
              className={`swipe-card${currentIndex === i ? ' active' : ''}${currentIndex - 1 === i ? ' prev' : ''}${currentIndex + 1 === i ? ' next' : ''}`}
              data-index={i}
              role="tabpanel"
              aria-label={`Card ${i+1} of 3`}
            >
              <h4>{`Swipe Demo Card ${i+1}`}</h4>
              <p>{i === 0 ? 'Swipe left or right to navigate between cards' : i === 1 ? 'Touch and drag to see smooth transitions' : 'Optimized for mobile touch interactions'}</p>
            </div>
          ))}
        </div>
        <div className="swipe-indicators" role="tablist" aria-label="Card navigation">
          {[0,1,2].map((i) => (
            <button
              key={i}
              className={`swipe-dot${currentIndex === i ? ' active' : ''}`}
              data-index={i}
              role="tab"
              aria-label={`Go to card ${i+1}`}
              aria-selected={currentIndex === i ? 'true' : 'false'}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <p id="swipe-instructions-react" className="swipe-instructions">Use arrow keys, spacebar, or swipe gestures to navigate. Click dots to jump to specific cards.</p>
      </div>

      <div className="touch-section">
        <h3 className="touch-section-title">Touch-Friendly Form Controls</h3>
        <form className="touch-form" onSubmit={(e)=>{e.preventDefault(); window.showToast && window.showToast('success','Form','Submitted');}}>
          <div className="touch-form-group">
            <label htmlFor="touch-email-react">Email Address</label>
            <input type="email" id="touch-email-react" className="touch-input" placeholder="Enter your email" />
          </div>
          <div className="touch-form-group">
            <label htmlFor="touch-country-react">Country</label>
            <select id="touch-country-react" className="touch-select">
              <option>United States</option>
              <option>Canada</option>
              <option>United Kingdom</option>
              <option>Australia</option>
            </select>
          </div>
          <div className="touch-form-group">
            <label className="touch-checkbox">
              <input type="checkbox" className="touch-checkbox-input" />
              <span className="touch-checkbox-label">Subscribe to newsletter</span>
            </label>
          </div>
          <div className="touch-form-group">
            <div className="touch-radio-group">
              <label className="touch-radio">
                <input type="radio" name="plan-react" value="basic" className="touch-radio-input" />
                <span className="touch-radio-label">Basic Plan</span>
              </label>
              <label className="touch-radio">
                <input type="radio" name="plan-react" value="premium" className="touch-radio-input" defaultChecked />
                <span className="touch-radio-label">Premium Plan</span>
              </label>
            </div>
          </div>
          <button type="submit" className="touch-submit-btn">Submit Form</button>
        </form>
      </div>
    </div>
  );
}


