import { Container } from "@mui/material";
import NavBar from "../components/NavBar";
import AppGrid from "../components/AppGrid";

export default function Dashboard() {
  return (
    <>
      <NavBar />
      <Container component="main" maxWidth="xl" sx={{ py: 4 }}>
        <AppGrid />
      </Container>
    </>
  );
}
