import {
  Alert,
  Button,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useState } from "react";
import NavBar from "../components/NavBar";
import PasswordField from "../components/PasswordField";
import { useChangePassword } from "../services/queries/queries";
import { getRequestError } from "../utils/applicationForm";

const EMPTY_FORM = { currentPassword: "", newPassword: "" };

export default function ChangePassword() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const { mutate, isPending, isSuccess, error, reset } = useChangePassword();

  const field = (name) => ({
    value: formData[name],
    error: Boolean(errors[name]),
    helperText: errors[name],
    onChange: (event) => {
      setFormData({ ...formData, [name]: event.target.value });
      setErrors({ ...errors, [name]: undefined });
      reset();
    },
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isPending) return;
    const newErrors = {};
    if (!formData.currentPassword)
      newErrors.currentPassword = "Enter your current password.";
    if (!formData.newPassword)
      newErrors.newPassword = "Choose a new password.";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    mutate(formData, {
      onSuccess: ({ data }) => {
        // The old token stops working once the password changes.
        localStorage.setItem("authToken", data.token);
        setFormData(EMPTY_FORM);
      },
    });
  };

  return (
    <>
      <NavBar />
      <Container component="main" maxWidth="sm" sx={{ py: 4 }}>
        <Typography component="h1" variant="h5" mb={3}>
          Change password
        </Typography>
        <Paper
          variant="outlined"
          component="form"
          noValidate
          onSubmit={handleSubmit}
          sx={{ p: { xs: 2.5, sm: 4 } }}
        >
          <Stack spacing={2.5}>
            <PasswordField
              label="Current password"
              placeholder=""
              autoComplete="current-password"
              {...field("currentPassword")}
            />
            <PasswordField
              label="New password"
              placeholder=""
              autoComplete="new-password"
              {...field("newPassword")}
              helperText={
                errors.newPassword ??
                "At least 6 characters, with upper and lower case letters, a number and a symbol."
              }
            />
            {error && (
              <Alert severity="error">
                {getRequestError(error, "Your password could not be changed.")}
              </Alert>
            )}
            {isSuccess && <Alert severity="success">Password changed.</Alert>}
            <Button
              type="submit"
              variant="contained"
              loading={isPending}
              sx={{ alignSelf: "flex-start" }}
            >
              Change password
            </Button>
          </Stack>
        </Paper>
      </Container>
    </>
  );
}
