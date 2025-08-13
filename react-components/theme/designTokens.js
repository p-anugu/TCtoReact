/**
 * JS design tokens mirroring styles/design-tokens.css.
 * Keys map to CSS variables so ThemeProvider can apply them on :root.
 * Create variants with `mergeTokens(base, overrides)` or pass `tokens` to ThemeProvider.
 */
// JS Design Tokens derived from styles/design-tokens.css
// Keys are CSS variable names so we can directly apply them as inline CSS variables
export const designTokens = {
  // Primary Colors
  "--primary-deep-blue": "#023051",
  "--primary-turquoise": "#00C8C8",
  "--primary-light-turquoise": "#E0F9F9",

  // Secondary / Accent Colors
  "--accent-orange": "#FC8845",
  "--accent-yellow": "#F79009",
  "--accent-purple": "#C280D2",
  "--accent-pink": "#FC4291",
  "--accent-green": "#78B479",
  "--accent-blue-light": "#2E9AE7",
  "--accent-blue-medium": "#228EAE",

  // Neutral Colors
  "--neutral-white": "#FFFFFF",
  "--neutral-beige": "#F5F5DC",
  "--neutral-grey-light": "#D9D9D9",
  "--neutral-grey-medium": "#9CA3AF",
  "--neutral-grey-dark": "#374151",
  "--neutral-black": "#111827",

  // Semantic Colors
  "--success": "#78B479",
  "--warning": "#F79009",
  "--error": "#EF4444",
  "--info": "#2E9AE7",

  // Typography
  "--font-primary": "'Manrope', -apple-system, BlinkMacSystemFont, sans-serif",
  "--text-xs": "0.75rem",
  "--text-sm": "0.875rem",
  "--text-base": "1rem",
  "--text-lg": "1.125rem",
  "--text-xl": "1.25rem",
  "--text-2xl": "1.5rem",
  "--text-3xl": "1.875rem",
  "--text-4xl": "2.25rem",
  "--text-5xl": "3rem",
  "--font-regular": 400,
  "--font-medium": 500,
  "--font-bold": 700,

  // Spacing
  "--space-0": 0,
  "--space-1": "0.25rem",
  "--space-2": "0.5rem",
  "--space-3": "0.75rem",
  "--space-4": "1rem",
  "--space-5": "1.25rem",
  "--space-6": "1.5rem",
  "--space-8": "2rem",
  "--space-10": "2.5rem",
  "--space-12": "3rem",
  "--space-16": "4rem",
  "--space-20": "5rem",

  // Border Radius
  "--radius-sm": "0.25rem",
  "--radius-md": "0.375rem",
  "--radius-lg": "0.5rem",
  "--radius-xl": "0.75rem",
  "--radius-full": "9999px",

  // Shadows
  "--shadow-sm": "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  "--shadow-md": "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
  "--shadow-lg": "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
  "--shadow-xl": "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
};

export function mergeTokens(base, overrides) {
  return { ...base, ...(overrides || {}) };
}
