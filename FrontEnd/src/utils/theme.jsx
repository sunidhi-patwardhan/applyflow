import { createTheme } from "@mui/material/styles";

// Cool slate neutrals with a calm blue. Green is for offers and red for
// rejections, so those colours always mean the same thing.
const theme = createTheme({
  cssVariables: { colorSchemeSelector: "class" },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: "#27598A", dark: "#1D466E", contrastText: "#FFFFFF" },
        success: { main: "#2B7155" },
        warning: { main: "#85601F" },
        error: { main: "#A6453F" },
        background: { default: "#F5F7FA", paper: "#FFFFFF" },
        text: { primary: "#17212E", secondary: "#546173" },
        divider: "#D7DEE7",
        desk: { main: "#E8EDF3" },
        board: { main: "#1B2E45", contrastText: "#F4F7FA" },
      },
    },
    dark: {
      palette: {
        primary: { main: "#8AB0D6", dark: "#A6C4E2", contrastText: "#10202F" },
        success: { main: "#84BC9F", contrastText: "#10202F" },
        warning: { main: "#D3B57F", contrastText: "#10202F" },
        error: { main: "#D99590", contrastText: "#10202F" },
        background: { default: "#151B23", paper: "#1E2630" },
        text: { primary: "#E6EBF1", secondary: "#A5B1BF" },
        divider: "#343F4C",
        desk: { main: "#10151C" },
        board: { main: "#1E2630", contrastText: "#F4F7FA" },
      },
    },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: `"General Sans", system-ui, -apple-system, "Segoe UI", sans-serif`,
    fontFamilyMono: `"Geist Mono", ui-monospace, Consolas, monospace`,
    h1: {
      fontSize: "clamp(2.5rem, 5.2vw, 4.25rem)",
      fontWeight: 600,
      lineHeight: 1.04,
      letterSpacing: "-0.03em",
    },
    h2: {
      fontSize: "clamp(1.9rem, 3.4vw, 2.75rem)",
      fontWeight: 600,
      lineHeight: 1.08,
      letterSpacing: "-0.03em",
    },
    h5: { fontWeight: 600, fontSize: "1.6rem", letterSpacing: "-0.02em" },
    h6: { fontWeight: 600, fontSize: "1.1rem", letterSpacing: "-0.01em" },
    button: { textTransform: "none", fontWeight: 500 },
  },
  components: {
    MuiButtonBase: {
      styleOverrides: {
        root: {
          "&.Mui-focusVisible": {
            outline: "2px solid var(--mui-palette-text-primary)",
            outlineOffset: 2,
          },
        },
      },
    },
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
  },
});

// A sheet of paper lying on the desk: light comes from the left, so its shadow
// falls right. Dark mode has no shadow, the lighter sheet is enough.
export const sheetSx = {
  border: 1,
  borderColor: "divider",
  bgcolor: "background.paper",
  boxShadow: "8px 10px 22px -12px rgba(23, 45, 75, 0.35)",
  ".dark &": { boxShadow: "none" },
};

export default theme;
