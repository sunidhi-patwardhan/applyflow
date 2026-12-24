import { Box, Paper, Stack, Typography } from "@mui/material";
import Logo from "./Logo";
import ProductPreview from "./ProductPreview";
import ThemeToggle from "./ThemeToggle";
import { sheetSx } from "../utils/theme";

export default function AuthLayout({ title, onSubmit, children }) {
  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: {
          xs: "minmax(0, 1fr)",
          md: "minmax(0, 1fr) minmax(0, 1fr)",
        },
      }}
    >
      <Stack sx={{ p: 2 }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Logo />
          <ThemeToggle />
        </Stack>
        <Box sx={{ width: "100%", maxWidth: 440, m: "auto", py: 4 }}>
          <Paper
            component="form"
            elevation={0}
            onSubmit={onSubmit}
            noValidate
            sx={{ ...sheetSx, p: { xs: 3, sm: 4 } }}
          >
            <Stack spacing={2.5}>
              <Typography variant="h5" component="h1">
                {title}
              </Typography>
              {children}
            </Stack>
          </Paper>
        </Box>
      </Stack>
      <Box
        sx={{
          bgcolor: "desk.main",
          display: { xs: "none", md: "grid" },
          alignItems: "center",
          overflow: "clip",
          p: 8,
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 480, mx: "auto" }}>
          <ProductPreview showSummary={false} />
        </Box>
      </Box>
    </Box>
  );
}
