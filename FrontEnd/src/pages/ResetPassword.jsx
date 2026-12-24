import { useState } from "react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import {
  Alert,
  Button,
  Link,
  Stack,
} from "@mui/material";
import AuthLayout from "../components/AuthLayout";
import PasswordField from "../components/PasswordField";
import { useResetPassword } from "../services/queries/queries";
import { getRequestError } from "../utils/applicationForm";

export default function ResetPassword() {
  const params = new URLSearchParams(useLocation().hash.slice(1));
  const email = params.get("email");
  const token = params.get("token");
  const [newPassword, setNewPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const { mutate, isPending, isSuccess, error } = useResetPassword();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!newPassword) {
      setPasswordError("Choose a password.");
      return;
    }
    mutate({ email, token, newPassword });
  };

  const renderContent = () => {
    if (isSuccess) {
      return (
        <Alert severity="success">
          Your password has been changed. You can now log in.
        </Alert>
      );
    }
    if (!email || !token) {
      return (
        <Alert severity="error">
          This reset link is incomplete. Please request a new one.
        </Alert>
      );
    }
    return (
      <>
        <PasswordField
          label="New Password"
          placeholder="Enter Your New Password"
          autoComplete="new-password"
          value={newPassword}
          onChange={(event) => {
            setNewPassword(event.target.value);
            setPasswordError("");
          }}
          error={Boolean(passwordError)}
          helperText={passwordError}
        />
        {error && (
          <Alert severity="error">
            {getRequestError(
              error,
              "Unable to reset your password. Please try again.",
            )}
          </Alert>
        )}
        <Button type="submit" variant="contained" loading={isPending}>
          Set new password
        </Button>
      </>
    );
  };

  return (
    <AuthLayout title="Set new password" onSubmit={handleSubmit}>
      {renderContent()}
      <Stack direction="row" justifyContent="space-between">
        <Link component={RouterLink} to="/login">
          Back to log in
        </Link>
        {!isSuccess && (
          <Link component={RouterLink} to="/forgot-password">
            Request a new link
          </Link>
        )}
      </Stack>
    </AuthLayout>
  );
}
