import {
  Alert,
  Button,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import PasswordField from "../components/PasswordField";
import { useApplications, useDeleteAccount } from "../services/queries/queries";
import { getRequestError } from "../utils/applicationForm";
import { useAuth } from "../utils/AuthContext";
import { clearFollowUps } from "../utils/reminders";
import { getCurrentUser } from "../utils/session";

export default function DeleteAccount() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const { data: applications } = useApplications();
  const { mutate, isPending, error, reset } = useDeleteAccount();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isPending) return;
    if (!password) {
      setPasswordError("Enter your password.");
      return;
    }
    mutate(
      { password },
      {
        onSuccess: () => {
          clearFollowUps();
          logout();
          navigate("/login", {
            replace: true,
            state: { message: "Your account was deleted." },
          });
        },
      },
    );
  };

  return (
    <>
      <NavBar />
      <Container component="main" maxWidth="sm" sx={{ py: 4 }}>
        <Typography component="h1" variant="h5" mb={3}>
          Delete my account
        </Typography>
        <Paper
          variant="outlined"
          component="form"
          noValidate
          onSubmit={handleSubmit}
          sx={{ p: { xs: 2.5, sm: 4 } }}
        >
          <Stack spacing={2.5}>
            <Alert severity="warning">
              This can&apos;t be undone.
            </Alert>
            <Typography>
              This deletes the account for{" "}
              <strong>{getCurrentUser()?.email}</strong>, including your
              profile, the feedback you sent and{" "}
              {applications?.length
                ? `all your saved applications (${applications.length})`
                : "any saved applications"}
              .
            </Typography>
            <PasswordField
              label="Enter your password to confirm"
              placeholder=""
              autoComplete="current-password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setPasswordError("");
                reset();
              }}
              error={Boolean(passwordError)}
              helperText={passwordError}
            />
            {error && (
              <Alert severity="error">
                {getRequestError(error, "Your account could not be deleted.")}
              </Alert>
            )}
            <Stack direction="row" flexWrap="wrap" gap={1.5}>
              <Button
                type="submit"
                variant="contained"
                color="error"
                loading={isPending}
              >
                Delete my account
              </Button>
              <Button component={Link} to="/dashboard" color="inherit">
                Keep my account
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Container>
    </>
  );
}
