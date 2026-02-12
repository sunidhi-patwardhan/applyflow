import HomeNavbar from "../components/HomeNavbar";
import HomeContent from "../components/HomeContent";
import { Stack } from "@mui/material";

export default function Home() {
  return (
    <Stack
      direction="column"
      alignItems="center"
      spacing={20}
      sx={{ overflow: "hidden" }}
    >
      <HomeNavbar />
      <HomeContent />
    </Stack>
  );
}
