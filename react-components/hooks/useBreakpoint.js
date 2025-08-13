import { useEffect, useMemo, useState } from 'react';

// Breakpoints aligned to index.html reference
// mobile: 0-767, tablet: 768-1023, desktop: 1024+
export function useBreakpoint() {
  const get = () => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1024;
    let bp = 'desktop';
    if (w < 768) bp = 'mobile';
    else if (w < 1024) bp = 'tablet';
    return { width: w, breakpoint: bp };
  };

  const [{ width, breakpoint }, setState] = useState(get());

  useEffect(() => {
    function onResize() { setState(get()); }
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const flags = useMemo(() => ({
    isMobile: breakpoint === 'mobile',
    isTablet: breakpoint === 'tablet',
    isDesktop: breakpoint === 'desktop'
  }), [breakpoint]);

  return { width, breakpoint, ...flags };
}


