import { createTheme, type Theme } from "@mui/material/styles";

/** @brief Identifier for a liturgical visual theme. */
export type SeasonKey =
  | "ORDINARY"
  | "ADVENT"
  | "LENT"
  | "ROSE"
  | "MARTYRDOM"
  | "SOLEMNITIES"
  | "MARIAN";

/** @brief Shared non-seasonal colors used by the application theme bridge. */
export const themeTokens = {
  parchment: "#F9F7F2",
  lightText: "#ffffff",
  fallbackSecondaryLight: "#D4AF37",
} as const;

const baseTypography = {
  fontFamily: "'Lora', serif", // 'serif' must be unquoted to be the generic family
  h1: { fontFamily: "'Cinzel', serif", fontWeight: 700 },
  h2: { fontFamily: "'Cinzel', serif", fontWeight: 600 },
} as const;

interface SeasonPalette {
  primary: { light?: string; main: string; dark: string };
  secondary: { light?: string; main: string; dark?: string };
  background: string;
  paper?: string;
}

const make = (p: SeasonPalette): Theme =>
  createTheme({
    palette: {
      // contrastText is left unset so MUI picks white or dark text per color
      primary: p.primary,
      secondary: p.secondary,
      background: p.paper
        ? { default: p.background, paper: p.paper }
        : { default: p.background },
      text: { primary: "#231F20", secondary: "#5A5350" },
    },
    typography: baseTypography,
  });

/** @brief Material UI themes keyed by liturgical season. */
export const seasons: Record<SeasonKey, Theme> = {
  ORDINARY: make({
    primary: { light: "#4F8A6A", main: "#1F5C3F", dark: "#123B28" },
    secondary: { light: "#D9B65C", main: "#B8901F", dark: "#8F6200" },
    background: "#F3F1E8",
    paper: "#FBFAF5",
  }),

  ADVENT: make({
    primary: { light: "#6B58A8", main: "#3B2A7A", dark: "#20154A" },
    secondary: { light: "#E0C36A", main: "#C9A227", dark: "#8F6F0E" },
    background: "#F1EEF8",
    paper: "#FAF8FD",
  }),

  LENT: make({
    primary: { light: "#85709A", main: "#5A4468", dark: "#2E2236" },
    secondary: { light: "#C4AA78", main: "#A98B4F", dark: "#7A6330" },
    background: "#ECE8E4",
    paper: "#F6F3F0",
  }),

  ROSE: make({
    primary: { main: "#964B58", dark: "#5E2F37" },
    secondary: { main: "#D4AF37" },
    background: "#f7f2f2",
  }),

  MARTYRDOM: make({
    primary: { light: "#D0504F", main: "#A4161A", dark: "#5C0A0D" },
    secondary: { light: "#E0C36A", main: "#C9A227", dark: "#8F6F0E" },
    background: "#FAF1EF",
    paper: "#FFF8F6",
  }),

  SOLEMNITIES: make({
    primary: { light: "#B8975A", main: "#7A5420", dark: "#2B2520" },
    secondary: { light: "#E8CF7A", main: "#D4AF37", dark: "#A8841C" },
    background: "#FFFBF0",
    paper: "#FFFFFF",
  }),

  MARIAN: make({
    primary: { light: "#5B86C0", main: "#1E4F91", dark: "#112F5A" },
    secondary: { light: "#E8CF7A", main: "#C9A227", dark: "#8F6F0E" },
    background: "#EEF3F9",
    paper: "#F8FAFD",
  }),
};
