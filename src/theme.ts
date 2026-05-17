export const theme = {
  colors: {
    bgApp: '#f5f5f7',
    bgWorkspace: '#e4e6eb',
    bgSurface: '#ffffff',
    bgSurfaceHover: '#f0f0f3',
    bgSurfaceActive: '#ece9f7',

    border: '#e5e5ea',
    borderStrong: '#d1d1d6',

    text: '#1c1c1e',
    textMuted: '#6b7280',
    textFaint: '#9ca3af',

    accent: '#7c3aed',
    accentHover: '#6d28d9',
    accentSoft: '#ede9fe',
  },
  shadows: {
    sm: '0 1px 2px rgba(0, 0, 0, 0.04)',
    md: '0 4px 12px rgba(0, 0, 0, 0.08)',
    artboard: '0 8px 32px rgba(0, 0, 0, 0.12)',
  },
  radii: {
    sm: '6px',
    md: '10px',
    lg: '14px',
  },
  sizes: {
    headerH: '56px',
    leftRailW: '72px',
    leftPanelW: '260px',
    rightPanelW: '280px',
  },
} as const;

export type AppTheme = typeof theme;
