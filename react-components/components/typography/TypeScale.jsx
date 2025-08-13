import React from "react";
import "../../styles/design-tokens.css";
import "../../styles/base.css";

export default function TypeScale() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
      <div>
        <h1 style={{ fontSize: 'var(--text-5xl)', color: 'var(--primary-deep-blue)', marginBottom: 'var(--space-2)' }}>Heading 1 - 3rem</h1>
        <p style={{ color: 'var(--neutral-grey-medium)' }}>Main page titles and hero sections</p>
      </div>
      <div>
        <h2 style={{ fontSize: 'var(--text-4xl)', color: 'var(--primary-deep-blue)', marginBottom: 'var(--space-2)' }}>Heading 2 - 2.25rem</h2>
        <p style={{ color: 'var(--neutral-grey-medium)' }}>Section headers and major content divisions</p>
      </div>
      <div>
        <h3 style={{ fontSize: 'var(--text-3xl)', color: 'var(--primary-deep-blue)', marginBottom: 'var(--space-2)' }}>Heading 3 - 1.875rem</h3>
        <p style={{ color: 'var(--neutral-grey-medium)' }}>Subsection headers and component titles</p>
      </div>
      <div>
        <h4 style={{ fontSize: 'var(--text-2xl)', color: 'var(--primary-deep-blue)', marginBottom: 'var(--space-2)' }}>Heading 4 - 1.5rem</h4>
        <p style={{ color: 'var(--neutral-grey-medium)' }}>Card titles and form section headers</p>
      </div>
      <div>
        <p style={{ fontSize: 'var(--text-lg)', color: 'var(--primary-deep-blue)', marginBottom: 'var(--space-2)' }}>Body Large - 1.125rem</p>
        <p style={{ color: 'var(--neutral-grey-medium)' }}>Lead paragraphs and emphasized text</p>
      </div>
      <div>
        <p style={{ fontSize: 'var(--text-base)', color: 'var(--primary-deep-blue)', marginBottom: 'var(--space-2)' }}>Body - 1rem</p>
        <p style={{ color: 'var(--neutral-grey-medium)' }}>Main content and general text</p>
      </div>
      <div>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--primary-deep-blue)', marginBottom: 'var(--space-2)' }}>Small - 0.875rem</p>
        <p style={{ color: 'var(--neutral-grey-medium)' }}>Captions, metadata, and secondary information</p>
      </div>
    </div>
  );
}
