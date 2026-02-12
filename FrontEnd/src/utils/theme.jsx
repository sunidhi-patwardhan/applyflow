import { createTheme } from "@mui/material/styles";
import { red } from "@mui/material/colors";

const theme = createTheme({
  cssVariables: true,
  palette: {
    primary: {
      main: "#27374D",
    },
    secondary: {
      main: "#526D82",
    },
    error: {
      main: red.A400,
    },
    background: {
      default: "#DDE6ED",
    },
  },
  typography: {
    fontFamily: `"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`,
    h5: {
      fontWeight: 800,
    },
    button: {
      textTransform: "none",
      fontWeight: 500,
    },
  },
});

export default theme;
