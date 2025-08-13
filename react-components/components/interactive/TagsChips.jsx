import React from "react";
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

export function TagInput({ initial = ['design', 'system'], onChange }) {
  const [tags, setTags] = React.useState(initial);
  const [text, setText] = React.useState('');

  const remove = (i) => {
    const next = tags.filter((_, idx) => idx !== i);
    setTags(next);
    onChange?.(next);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && text.trim()) {
      const next = [...tags, text.trim()];
      setTags(next);
      setText('');
      onChange?.(next);
      e.preventDefault();
    }
  };

  return (
    <div>
      <label style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 'var(--font-medium)' }}>Tag Input</label>
      <div className="tags-input-container">
        <div className="tags-list">
          {tags.map((t, i) => (
            <span key={`${t}-${i}`} className="tag-chip">
              <span>{t}</span>
              <button className="tag-remove" onClick={() => remove(i)}>×</button>
            </span>
          ))}
        </div>
        <input
          className="tag-input"
          placeholder="Add a tag..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKeyDown}
        />
      </div>
    </div>
  );
}

export function Chips({ options = ['All', 'Components', 'Forms', 'Data', 'Interactive'] }) {
  const [active, setActive] = React.useState('All');
  return (
    <div>
      <div className="chips-selection" style={{ marginTop: 'var(--space-4)' }}>
        {options.map(opt => (
          <div
            key={opt}
            className={`chip-option ${active === opt ? 'active' : ''}`}
            onClick={() => setActive(opt)}
          >
            {opt}
          </div>
        ))}
      </div>
    </div>
  );
}
