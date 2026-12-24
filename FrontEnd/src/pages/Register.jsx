import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Alert,
  Button,
  Link,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AuthLayout from "../components/AuthLayout";
import PasswordField from "../components/PasswordField";
import { useRegister } from "../services/queries/queries";
import { getRequestError } from "../utils/applicationForm";

const EMPTY_FORM = { firstname: "", lastname: "", email: "", password: "" };

const REQUIRED_MESSAGES = {
  firstname: "Enter your first name.",
  lastname: "Enter your last name.",
  email: "Enter your email.",
  password: "Choose a password.",
};

export default function Register() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const { mutate, isPending, isSuccess, error, reset } = useRegister();

  const field = (name) => ({
    value: formData[name],
    error: Boolean(errors[name]),
    helperText: errors[name],
    fullWidth: true,
    required: true,
    onChange: (event) => {
      setFormData({ ...formData, [name]: event.target.value });
      setErrors({ ...errors, [name]: undefined });
      if (error) reset();
    },
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isPending) return;

    const newErrors = {};
    for (const [name, message] of Object.entries(REQUIRED_MESSAGES)) {
      if (!formData[name].trim()) newErrors[name] = message;
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    mutate({ ...formData, email: formData.email.trim() });
  };

  if (isSuccess) {
    return (
      <AuthLayout title="Account created">
        <Alert severity="success">You can now log in to ApplyFlow.</Alert>
        <Button component={RouterLink} to="/login" variant="contained">
          Log in
        </Button>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Create your account" onSubmit={handleSubmit}>
      {error && (
        <Alert severity="error">
          {getRequestError(
            error,
            "Registration failed. Please check your details.",
          )}
        </Alert>
      )}
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2.5}>
        <TextField
          label="First name"
          autoComplete="given-name"
          {...field("firstname")}
        />
        <TextField
          label="Last name"
          autoComplete="family-name"
          {...field("lastname")}
        />
      </Stack>
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        {...field("email")}
      />
      <PasswordField
        autoComplete="new-password"
        {...field("password")}
        helperText={
          errors.password ??
          "At least 6 characters, with upper and lower case letters, a number and a symbol."
        }
      />
      <Button type="submit" variant="contained" size="large" loading={isPending}>
        Create account
      </Button>
      <Typography variant="body2" align="center">
        Already have an account?{" "}
        <Link component={RouterLink} to="/login">
          Log in
        </Link>
      </Typography>
    </AuthLayout>
  );
}
