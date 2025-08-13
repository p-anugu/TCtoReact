/*
  Calendar Component
  - Visual parity relies on global classes from styles/components.css:
    `calendar-container`, `calendar-header`, `calendar-nav-btn`, `calendar-month-year`,
    `calendar-grid`, `calendar-day-header`, `calendar-day`, `other-month`, `today`,
    `selected`, `calendar-day-number`, `calendar-event`, `event-success`, `event-warning`.
  - Behavior mirrors original: month navigation, 7x6 grid (42 cells), sample events, select-day toast.
*/
import React, { useMemo, useState } from 'react';
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

const monthNames = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];

function buildMonthGrid(displayYear, displayMonth) {
  const today = new Date();
  const firstDay = new Date(displayYear, displayMonth, 1);
  const lastDay = new Date(displayYear, displayMonth + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startDow = firstDay.getDay();

  const prevMonthLast = new Date(displayYear, displayMonth, 0).getDate();

  const cells = [];
  // Previous month trailing days
  for (let i = startDow - 1; i >= 0; i--) {
    const dayNum = prevMonthLast - i;
    cells.push({ day: dayNum, other: true, today: false });
  }
  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    const isToday = today.getFullYear() === displayYear && today.getMonth() === displayMonth && today.getDate() === d;
    const events = [];
    if (d === 3) events.push({ text: 'Team Meeting' });
    if (d === 5) events.push({ text: 'Product Launch', cls: 'event-success' });
    if (d === 8) events.push({ text: 'Deadline', cls: 'event-warning' });
    if (d === 15) events.push({ text: 'Client Call' });
    cells.push({ day: d, other: false, today: isToday, events });
  }
  // Next month leading days to reach 42 cells
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) cells.push({ day: d, other: true, today: false });
  return cells;
}

export default function Calendar() {
  const initial = new Date();
  const [month, setMonth] = useState(initial.getMonth());
  const [year, setYear] = useState(initial.getFullYear());
  const [selectedKey, setSelectedKey] = useState(null);

  const cells = useMemo(() => buildMonthGrid(year, month), [year, month]);

  const goPrev = () => {
    let m = month - 1; let y = year;
    if (m < 0) { m = 11; y -= 1; }
    setMonth(m); setYear(y);
  };
  const goNext = () => {
    let m = month + 1; let y = year;
    if (m > 11) { m = 0; y += 1; }
    setMonth(m); setYear(y);
  };

  const onSelect = (index) => {
    setSelectedKey(index);
    const cell = cells[index];
    if (!cell.other && typeof window !== 'undefined' && window.showToast) {
      window.showToast('info', 'Date Selected', `Selected ${monthNames[month]} ${cell.day}, ${year}`);
    }
  };

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <button className="calendar-nav-btn" onClick={goPrev}>‹</button>
        <div className="calendar-month-year" id="calendar-month-year">{monthNames[month]} {year}</div>
        <button className="calendar-nav-btn" onClick={goNext}>›</button>
      </div>

      <div className="calendar-grid">
        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
          <div key={d} className="calendar-day-header">{d}</div>
        ))}
        {cells.map((c, i) => (
          <div
            key={i}
            className={`calendar-day ${c.other ? 'other-month' : ''} ${c.today ? 'today' : ''} ${selectedKey === i ? 'selected' : ''}`}
            onClick={() => onSelect(i)}
          >
            <div className="calendar-day-number">{c.day}</div>
            {!c.other && c.events && c.events.map((e, idx) => (
              <div key={idx} className={`calendar-event ${e.cls || ''}`}>{e.text}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
