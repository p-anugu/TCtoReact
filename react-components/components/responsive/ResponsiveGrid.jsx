import React from 'react';
import { useBreakpoint } from '../../hooks/useBreakpoint';

export default function ResponsiveGrid({ children }) {
  const { breakpoint } = useBreakpoint();
  const cols = breakpoint === 'mobile' ? 1 : breakpoint === 'tablet' ? 2 : 3;
  const gap = 'var(--space-4)';
  const style = { display: 'grid', gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gap };
  return <div style={style}>{children}</div>;
}


