import Stack from "@mui/material/Stack";
import NavBar from "../components/NavBar";
import AppInfo from "../components/AppInfo";

export default function Dashboard() {
  return (
    <Stack
      direction="column"
      justifyContent="space-between"
      sx={{ width: "100%" }}
      spacing={10}
    >
      <NavBar />
      <AppInfo />
    </Stack>
  );
}
