import { useState } from "react";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import { Alert, Button, Link, TextField, Typography } from "@mui/material";
import AuthLayout from "../components/AuthLayout";
import PasswordField from "../components/PasswordField";
import { useLogin } from "../services/queries/queries";
import { getRequestError } from "../utils/applicationForm";

export default function LogIn() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState("");

  const { mutate: login, isPending } = useLogin();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isPending) return;
    setErrorMessage("");

    const newErrors = {};
    if (!email.trim()) newErrors.email = "Enter your email.";
    if (!password) newErrors.password = "Enter your password.";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    login(
      { email: email.trim(), password },
      {
        onSuccess: (data) => {
          localStorage.setItem("authToken", data.data.token);
          navigate("/dashboard");
        },
        onError: (error) => {
          setErrorMessage(
            getRequestError(error, "Unable to log in. Please try again."),
          );
        },
      },
    );
  };

  return (
    <AuthLayout title="Log in" onSubmit={handleSubmit}>
      {state?.message && !errorMessage && (
        <Alert severity="success">{state.message}</Alert>
      )}
      {errorMessage && <Alert severity="error">{errorMessage}</Alert>}
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
          setErrors({ ...errors, email: undefined });
        }}
        error={Boolean(errors.email)}
        helperText={errors.email}
        fullWidth
        required
      />
      <PasswordField
        autoComplete="current-password"
        value={password}
        onChange={(event) => {
          setPassword(event.target.value);
          setErrors({ ...errors, password: undefined });
        }}
        error={Boolean(errors.password)}
        helperText={errors.password}
      />
      <Link
        component={RouterLink}
        to="/forgot-password"
        variant="body2"
        sx={{ alignSelf: "flex-end" }}
      >
        Forgot password?
      </Link>
      <Button type="submit" variant="contained" size="large" loading={isPending}>
        Log in
      </Button>
      <Typography variant="body2" align="center">
        Don&apos;t have an account?{" "}
        <Link component={RouterLink} to="/register">
          Sign up
        </Link>
      </Typography>
    </AuthLayout>
  );
}
