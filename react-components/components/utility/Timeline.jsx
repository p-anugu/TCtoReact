import React from 'react';

export default function Timeline() {
  return (
    <div className="timeline-demo">
      {/* Interactive Timeline */}
      <div className="timeline-section">
        <h3>Interactive Timeline</h3>
        <div className="timeline-controls">
          <button className="btn btn-sm btn-secondary" onClick={() => window.timelineGoTo && window.timelineGoTo(0)}>Start</button>
          <button className="btn btn-sm btn-primary" onClick={() => window.timelinePrevious && window.timelinePrevious()}>← Previous</button>
          <button className="btn btn-sm btn-primary" onClick={() => window.timelineNext && window.timelineNext()}>Next →</button>
          <button className="btn btn-sm btn-secondary" onClick={() => window.timelineGoTo && window.timelineGoTo(4)}>End</button>
        </div>

        <div className="timeline timeline-interactive" id="interactive-timeline">
          {[{
            icon:'🚀', title:'Project Kickoff', desc:'Initial project meeting and team assembly', date:'Week 1'
          },{
            icon:'📊', title:'Research & Analysis', desc:'Market research and competitor analysis', date:'Week 2-3'
          },{
            icon:'🎨', title:'Design Phase', desc:'Wireframing, prototyping, and visual design', date:'Week 4-6'
          },{
            icon:'⚙️', title:'Implementation', desc:'Development and feature implementation', date:'Week 7-10'
          },{
            icon:'🎯', title:'Launch', desc:'Product launch and post-launch monitoring', date:'Week 11'
          }].map((s, i) => (
            <div key={i} className="timeline-item" data-step={i}>
              <div className="timeline-marker"><span className="timeline-icon">{s.icon}</span></div>
              <div className="timeline-content">
                <h4 className="timeline-title">{s.title}</h4>
                <p className="timeline-description">{s.desc}</p>
                <div className="timeline-date">{s.date}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="timeline-progress">
          <span className="timeline-progress-text">Step <span id="current-step">1</span> of 5</span>
          <div className="timeline-progress-bar"><div className="timeline-progress-fill" id="timeline-progress-fill"></div></div>
        </div>
      </div>

      {/* Vertical Timeline */}
      <div className="timeline-section">
        <h3>Vertical Timeline</h3>
        <div className="timeline timeline-vertical">
          <div className="timeline-item">
            <div className="timeline-marker timeline-marker-success"><span className="timeline-icon">✓</span></div>
            <div className="timeline-content">
              <div className="timeline-time">9:00 AM</div>
              <h4 className="timeline-title">Account Created</h4>
              <p className="timeline-description">New customer account successfully created with email verification completed.</p>
              <div className="timeline-meta"><span className="timeline-user">by John Smith</span><span className="timeline-date">Jan 15, 2024</span></div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-marker timeline-marker-info"><span className="timeline-icon">📧</span></div>
            <div className="timeline-content">
              <div className="timeline-time">9:15 AM</div>
              <h4 className="timeline-title">Welcome Email Sent</h4>
              <p className="timeline-description">Automated welcome email dispatched with onboarding instructions and next steps.</p>
              <div className="timeline-meta"><span className="timeline-user">System</span><span className="timeline-date">Jan 15, 2024</span></div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-marker timeline-marker-warning"><span className="timeline-icon">⚠️</span></div>
            <div className="timeline-content">
              <div className="timeline-time">10:30 AM</div>
              <h4 className="timeline-title">Profile Incomplete</h4>
              <p className="timeline-description">Customer profile missing required information. Reminder notification scheduled.</p>
              <div className="timeline-meta"><span className="timeline-user">System</span><span className="timeline-date">Jan 15, 2024</span></div>
            </div>
          </div>
          <div className="timeline-item timeline-item-current">
            <div className="timeline-marker timeline-marker-primary"><span className="timeline-icon">🔄</span></div>
            <div className="timeline-content">
              <div className="timeline-time">2:45 PM</div>
              <h4 className="timeline-title">Profile Update in Progress</h4>
              <p className="timeline-description">Customer currently updating profile information and account preferences.</p>
              <div className="timeline-meta"><span className="timeline-user">by John Smith</span><span className="timeline-date">Jan 15, 2024</span></div>
            </div>
          </div>
          <div className="timeline-item timeline-item-future">
            <div className="timeline-marker"><span className="timeline-icon">📋</span></div>
            <div className="timeline-content">
              <div className="timeline-time">Pending</div>
              <h4 className="timeline-title">First Purchase</h4>
              <p className="timeline-description">Awaiting customer's first product purchase to complete onboarding flow.</p>
              <div className="timeline-meta"><span className="timeline-user">Scheduled</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Timeline */}
      <div className="timeline-section">
        <h3>Horizontal Timeline</h3>
        <div className="timeline timeline-horizontal">
          <div className="timeline-item">
            <div className="timeline-marker timeline-marker-success"><span className="timeline-icon">1</span></div>
            <div className="timeline-content">
              <h4 className="timeline-title">Planning</h4>
              <p className="timeline-description">Project scope and requirements analysis</p>
              <div className="timeline-status">Completed</div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-marker timeline-marker-success"><span className="timeline-icon">2</span></div>
            <div className="timeline-content">
              <h4 className="timeline-title">Design</h4>
              <p className="timeline-description">UI/UX design and prototyping phase</p>
              <div className="timeline-status">Completed</div>
            </div>
          </div>
          <div className="timeline-item timeline-item-current">
            <div className="timeline-marker timeline-marker-primary"><span className="timeline-icon">3</span></div>
            <div className="timeline-content">
              <h4 className="timeline-title">Development</h4>
              <p className="timeline-description">Frontend and backend implementation</p>
              <div className="timeline-status">In Progress</div>
            </div>
          </div>
          <div className="timeline-item timeline-item-future">
            <div className="timeline-marker"><span className="timeline-icon">4</span></div>
            <div className="timeline-content">
              <h4 className="timeline-title">Testing</h4>
              <p className="timeline-description">Quality assurance and bug fixing</p>
              <div className="timeline-status">Pending</div>
            </div>
          </div>
          <div className="timeline-item timeline-item-future">
            <div className="timeline-marker"><span className="timeline-icon">5</span></div>
            <div className="timeline-content">
              <h4 className="timeline-title">Launch</h4>
              <p className="timeline-description">Public release and monitoring</p>
              <div className="timeline-status">Upcoming</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


