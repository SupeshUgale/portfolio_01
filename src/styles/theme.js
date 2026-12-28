/**
 * Centralized Aurora Gradient 3D color palette for Supesh Ugale's portfolio.
 */
export const theme = {
  colors: {
    background: '#10102B', // Deep Midnight
    violet: '#A78BFA',     // Aurora Violet
    teal: '#5EEAD4',       // Aurora Teal
    blue: '#60A5FA',       // Electric Blue
    white: '#F8FAFC',      // Soft White
    lavender: '#C4B5FD',   // Muted Lavender
  },
};

export function hexToRgba(hex, alpha = 1) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
