import { Stack, Button } from "@mui/material";
import image from "../assets/images/bgimg.png";
import { Link } from "react-router-dom";

export default function HomeContent() {
  return (
    <Stack
      direction="row"
      justifyContent="center"
      alignItems="center"
      spacing={10}
    >
      <Stack direction="column" alignItems="left" spacing={5} p={2}>
        <h1>ApplyFlow</h1>
        <p>
          ApplyFlow is a job application tracking tool designed to help you
          manage your job search process efficiently. With ApplyFlow, you can
          easily keep track of your applications, and organize your job search
          in one place.
        </p>

        <h3>Key Features</h3>
        <ul>
          <li>Track your job applications in one place</li>
          <li>Organize your job search with customizable categories</li>
          <li>Visualize your job search progress with charts and graphs</li>
        </ul>

        <Button
          variant="contained"
          color="primary"
          sx={{ margin: 2, width: 150 }}
          component={Link}
          to="/signin"
        >
          Get Started
        </Button>
      </Stack>
      <Stack>
        <img src={image} alt="ApplyFlow" style={{ maxWidth: 600 }} />
      </Stack>
    </Stack>
  );
}
