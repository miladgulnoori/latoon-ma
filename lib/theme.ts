import { DarkTheme, DefaultTheme, type Theme } from '@react-navigation/native';

export const THEME = {
  light: {
    radius: '1.2rem',

    background: 'hsl(0 0% 100%)',
    foreground: 'hsl(0 0% 14%)',

    card: 'hsl(0 0% 100%)',
    cardForeground: 'hsl(0 0% 14%)',

    popover: 'hsl(0 0% 100%)',
    popoverForeground: 'hsl(0 0% 14%)',

    primary: 'hsl(187 61% 53%)',
    primaryForeground: 'hsl(0 0% 15%)',

    secondary: 'hsl(0 0% 97%)',
    secondaryForeground: 'hsl(0 0% 20%)',

    muted: 'hsl(0 0% 97%)',
    mutedForeground: 'hsl(0 0% 56%)',

    accent: 'hsl(0 0% 97%)',
    accentForeground: 'hsl(0 0% 20%)',

    destructive: 'hsl(27 85% 58%)',

    border: 'hsl(0 0% 92%)',
    input: 'hsl(0 0% 92%)',
    ring: 'hsl(0 0% 71%)',

    chart1: 'hsl(41 72% 65%)',
    chart2: 'hsl(187 45% 55%)',
    chart3: 'hsl(227 30% 40%)',
    chart4: 'hsl(84 70% 83%)',
    chart5: 'hsl(70 65% 77%)',
  },

  dark: {
    radius: '1.2rem',

    background: 'hsl(0 0% 9%)',
    foreground: 'hsl(0 0% 98%)',

    card: 'hsl(0 0% 13%)',
    cardForeground: 'hsl(0 0% 98%)',

    popover: 'hsl(0 0% 13%)',
    popoverForeground: 'hsl(0 0% 98%)',

    primary: 'hsl(187 61% 53%)',
    primaryForeground: 'hsl(0 0% 15%)',

    secondary: 'hsl(0 0% 17%)',
    secondaryForeground: 'hsl(0 0% 98%)',

    muted: 'hsl(0 0% 17%)',
    mutedForeground: 'hsl(0 0% 70%)',

    accent: 'hsl(0 0% 17%)',
    accentForeground: 'hsl(0 0% 98%)',

    destructive: 'hsl(0 70% 60%)',

    border: 'hsl(0 0% 20%)',
    input: 'hsl(0 0% 20%)',
    ring: 'hsl(0 0% 45%)',

    chart1: 'hsl(264 70% 55%)',
    chart2: 'hsl(162 55% 55%)',
    chart3: 'hsl(70 65% 60%)',
    chart4: 'hsl(303 70% 60%)',
    chart5: 'hsl(16 70% 55%)',
  },
};

export const NAV_THEME: Record<'light' | 'dark', Theme> = {
  light: {
    ...DefaultTheme,
    colors: {
      background: THEME.light.background,
      border: THEME.light.border,
      card: THEME.light.card,
      notification: THEME.light.destructive,
      primary: THEME.light.primary,
      text: THEME.light.foreground,
    },
  },
  dark: {
    ...DarkTheme,
    colors: {
      background: THEME.dark.background,
      border: THEME.dark.border,
      card: THEME.dark.card,
      notification: THEME.dark.destructive,
      primary: THEME.dark.primary,
      text: THEME.dark.foreground,
    },
  },
};
