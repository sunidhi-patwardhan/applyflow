import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Alert,
  Button,
  Link,
  TextField,
  Typography,
} from "@mui/material";
import AuthLayout from "../components/AuthLayout";
import { useForgotPassword } from "../services/queries/queries";
import { getRequestError } from "../utils/applicationForm";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const { mutate, isPending, isSuccess, error } = useForgotPassword();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) {
      setEmailError("Enter your email.");
      return;
    }
    mutate({ email: email.trim() });
  };

  return (
    <AuthLayout title="Forgot password" onSubmit={handleSubmit}>
      <Typography>
        Enter your email and we&apos;ll send you a link to set a new
        password.
      </Typography>
      <TextField
        label="Email"
        type="email"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
          setEmailError("");
        }}
        error={Boolean(emailError)}
        helperText={emailError}
        autoComplete="email"
        fullWidth
        required
      />
      {error && (
        <Alert severity="error">
          {getRequestError(
            error,
            "Unable to request a reset link. Please try again.",
          )}
        </Alert>
      )}
      {isSuccess && (
        <Alert severity="success">
          If that email is registered, a reset link will be sent.
        </Alert>
      )}
      <Button type="submit" variant="contained" loading={isPending}>
        Send reset link
      </Button>
      <Link component={RouterLink} to="/login" align="center">
        Back to log in
      </Link>
    </AuthLayout>
  );
}
