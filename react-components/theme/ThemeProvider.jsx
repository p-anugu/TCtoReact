/**
 * ThemeProvider – applies design tokens as CSS variables to :root and provides them via context.
 * Override tokens by passing `tokens` prop (e.g., { "--primary-turquoise": "#06D6D6" }).
 * Keeps parity with CSS tokens while enabling runtime theming.
 */
import React, { createContext, useContext, useEffect, useMemo } from 'react';
import { designTokens, mergeTokens } from './designTokens';

const ThemeContext = createContext({ tokens: designTokens, setTokens: () => {} });

export function ThemeProvider({ tokens: overrideTokens, children }) {
  const tokens = useMemo(() => mergeTokens(designTokens, overrideTokens), [overrideTokens]);

  useEffect(() => {
    const root = document.documentElement;
    if (!root) return;

    Object.entries(tokens).forEach(([key, value]) => {
      root.style.setProperty(key, String(value));
    });

    // Cleanup: optional revert logic (not necessary here)
    return () => {};
  }, [tokens]);

  const value = useMemo(() => ({ tokens }), [tokens]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
