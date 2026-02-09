import HomeNavbar from "../components/HomeNavbar";
import HomeContent from "../components/HomeContent";
import { Button, Stack } from "@mui/material";

export default function Home() {
  return (
    <Stack direction="column" alignItems="center" spacing={2}>
      <HomeNavbar />
      <HomeContent />
      <Button variant="contained" color="primary" sx={{ margin: 2 }}>
        Get Started
      </Button>
    </Stack>
  );
}
