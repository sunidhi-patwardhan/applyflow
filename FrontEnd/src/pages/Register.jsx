import * as React from "react";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import { Link as RouterLink } from "react-router-dom";
import { Avatar, Button, Link, TextField, Typography } from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import theme from "../utils/theme";
import { useRegister } from "../services/queries/queries";

const Register = () => {
  const [firstname, setFirstname] = React.useState("");
  const [lastname, setLastname] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [errorMessage, setErrorMessage] = React.useState("");
  const [successMessage, setSuccessMessage] = React.useState("");

  const { mutate, isPending, error } = useRegister();

  const paperStyle = {
    padding: 20,
    width: 500,
    borderRadius: "12px",
    boxShadow: "0px 0px 2px rgba(0, 0, 0, 25)",
  };
  const btnstyle = {
    backgroundColor: theme.palette.primary.main,
    margin: "12px 0",
    width: 90,
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!firstname || !lastname || !email || !password) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }
    if (isPending) return;

    mutate(
      { email, firstname, lastname, password },
      {
        onSuccess: () => {
          setSuccessMessage("Registration successful! You can now log in.");
          setEmail("");
          setFirstname("");
          setLastname("");
          setPassword("");
        },
        onError: (error) => {
          let message = "An error occurred during registration.";
          if (error.response) {
            // Server responded with error
            message =
              error.response.data?.message ||
              "Registration failed. Please check your details.";
          } else if (error.request) {
            // Network error
            message =
              "Unable to connect to the server. Please check your internet connection.";
          }
          setErrorMessage(message);
        },
      },
    );
  };

  return (
    <Grid
      align="center"
      sx={{
        minHeight: "100vh",
        py: 12,
        backgroundColor: theme.palette.background.default,
      }}
    >
      <Grid align="center">
        <h2>ApplyFlow</h2>
      </Grid>

      <Paper
        component="form"
        onSubmit={handleSubmit}
        noValidate
        style={paperStyle}
      >
        <Grid align="center">
          <Avatar>
            <LockOutlinedIcon style={{ color: theme.palette.primary.main }} />
          </Avatar>
          <h2>Register</h2>
        </Grid>
        <TextField
          label="Email"
          type="email"
          placeholder="Enter Your Email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (errorMessage) {
              setErrorMessage("");
            }
            if (successMessage) {
              setSuccessMessage("");
            }
          }}
          fullWidth
          required
        />
        <div style={{ padding: 5 }}></div>
        <TextField
          label="Firstname"
          type="text"
          placeholder="Enter Your First Name"
          value={firstname}
          onChange={(event) => {
            setFirstname(event.target.value);
            if (errorMessage) {
              setErrorMessage("");
            }
            if (successMessage) {
              setSuccessMessage("");
            }
          }}
          fullWidth
          required
        />
        <div style={{ padding: 5 }}></div>
        <TextField
          label="Lastname"
          type="text"
          placeholder="Enter Your Last Name"
          value={lastname}
          onChange={(event) => {
            setLastname(event.target.value);
            if (errorMessage) {
              setErrorMessage("");
            }
            if (successMessage) {
              setSuccessMessage("");
            }
          }}
          fullWidth
          required
        />
        <div style={{ padding: 5 }}></div>
        <TextField
          label="Password"
          placeholder="Enter Your Password"
          type="password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            if (errorMessage) {
              setErrorMessage("");
            }
            if (successMessage) {
              setSuccessMessage("");
            }
          }}
          fullWidth
          required
        />
        {errorMessage && (
          <Typography color="error" sx={{ mt: 1 }}>
            {errorMessage}
          </Typography>
        )}
        {successMessage && (
          <Typography color="success.main" sx={{ mt: 1 }}>
            {successMessage}
          </Typography>
        )}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Button
            style={btnstyle}
            type="submit"
            color="primary"
            variant="contained"
            fullWidth
          >
            Register
          </Button>
        </div>

        <Typography p={2}>
          Already have an account?
          <Link
            component={RouterLink}
            to="/login"
            style={{ color: theme.palette.primary.main }}
          >
            Login
          </Link>
        </Typography>
      </Paper>
    </Grid>
  );
};

export default Register;
