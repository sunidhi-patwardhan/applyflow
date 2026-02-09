import { Stack, Button } from "@mui/material";

export default function HomeContent() {
  return (
    <>
      <Stack
        direction="column"
        alignItems="left"
        spacing={1}
        backgroundColor="#f5f5f5"
        p={2}
      >
        <h1>ApplyFlow</h1>
        <p>
          ApplyFlow is a job application tracking tool designed to help you
          manage your job search process efficiently. With ApplyFlow, you can
          easily keep track of your applications, and organize your job search
          in one place.
        </p>
      </Stack>
    </>
  );
}
