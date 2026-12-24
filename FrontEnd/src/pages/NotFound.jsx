import { Button, Container, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import NavBar from "../components/NavBar";

export default function NotFound() {
  return (
    <>
      <NavBar />
      <Container component="main" sx={{ py: 12, textAlign: "center" }}>
        <Typography component="h1" variant="h2" gutterBottom>
          Page not found
        </Typography>
        <Typography color="text.secondary" mb={3}>
          The link may be old or mistyped.
        </Typography>
        <Button component={Link} to="/" variant="contained">
          Go to the home page
        </Button>
      </Container>
    </>
  );
}
