import { useState } from "react";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { Avatar, Button, Link, TextField, Typography } from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import theme from "../utils/theme";
import { useLogin } from "../services/queries/queries";
import { getRequestError } from "../utils/applicationForm";

const LogIn = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const { mutate: login, isPending } = useLogin();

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

    if (isPending) return;

    login(
      { email, password },
      {
        onSuccess: (data) => {
          localStorage.setItem("authToken", data.data.token);
          navigate("/dashboard");
        },
        onError: (error) => {
          setErrorMessage(
            error.response?.status === 401
              ? "Invalid email or password."
              : getRequestError(error, "Unable to log in. Please try again."),
          );
        },
      },
    );
  };

  return (
    <Grid
      align="center"
      sx={{
        minHeight: "100vh",
        py: 20,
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
          <h2>Log In</h2>
        </Grid>
        <TextField
          label="Email"
          type="text"
          placeholder="Enter Your Email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (errorMessage) {
              setErrorMessage("");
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
          }}
          fullWidth
          required
        />
        {errorMessage && (
          <Typography color="error" sx={{ mt: 1 }}>
            {errorMessage}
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
            Log In
          </Button>
        </div>

        <Typography p={2}>
          Don't have an account?
          <Link
            component={RouterLink}
            to="/register"
            style={{ color: theme.palette.primary.main }}
          >
            register
          </Link>
        </Typography>
      </Paper>
    </Grid>
  );
};

export default LogIn;
