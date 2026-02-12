import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Container,
  Button,
  Stack,
} from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import { Link } from "react-router-dom";

const pages = ["Sign In", "Sign Up"];

function HomeNavbar() {
  return (
    <AppBar>
      <Container maxWidth="xl">
        <Toolbar
          disableGutters
          sx={{
            display: "flex",
            justifyContent: "space-between",
            position: "static",
            top: 0,
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <WorkIcon sx={{ display: { xs: "none", md: "flex" }, mr: 1 }} />
            <Typography
              variant="h6"
              noWrap
              component="a"
              sx={{
                mr: 2,
                display: { xs: "none", md: "flex" },
                fontFamily: "monospace",
                fontWeight: 700,
                letterSpacing: ".3rem",
                color: "inherit",
                textDecoration: "none",
              }}
            >
              APPLYFLOW
            </Typography>
          </Stack>

          <Box sx={{ marginLeft: "auto", display: { xs: "none", md: "flex" } }}>
            {pages.map((page) => (
              <Button
                key={page}
                sx={{ my: 2, color: "white", display: "flex" }}
                component={Link}
                to={page === "Sign In" ? "/signin" : "/signup"}
              >
                {page}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
export default HomeNavbar;
