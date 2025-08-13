import React from 'react';
import { useBreakpoint } from '../../hooks/useBreakpoint';

export default function ResponsiveTypography() {
  const { breakpoint } = useBreakpoint();
  const scale = breakpoint === 'mobile' ? 1 : breakpoint === 'tablet' ? 1.05 : 1.1;
  const small = { fontSize: `calc(var(--text-sm) * ${scale})` };
  const base = { fontSize: `calc(var(--text-base) * ${scale})` };
  const lg = { fontSize: `calc(var(--text-lg) * ${scale})` };
  const xl = { fontSize: `calc(var(--text-xl) * ${scale})` };
  return (
    <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
      <p style={small}>This is small text, scales with breakpoint.</p>
      <p style={base}>This is base text, scales with breakpoint.</p>
      <p style={lg}><strong>Large text</strong> scales with breakpoint.</p>
      <h3 style={xl}>Heading scales with breakpoint</h3>
    </div>
  );
}


