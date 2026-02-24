import * as React from "react";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import { Link as RouterLink } from "react-router-dom";
import { Avatar, Button, Link, TextField, Typography } from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import theme from "../utils/theme";

const LogIn = () => {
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

  const handleClick = () => {
    const username = document.querySelector('input[type="text"]').value;
    const password = document.querySelector('input[type="password"]').value;
    if (username === "admin" && password === "admin") {
      window.location.href = "/dashboard";
    } else {
      alert("Invalid username or password.");
    }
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

      <Paper style={paperStyle}>
        <Grid align="center">
          <Avatar>
            <LockOutlinedIcon style={{ color: theme.palette.primary.main }} />
          </Avatar>
          <h2>Log In</h2>
        </Grid>
        <TextField
          label="Username"
          type="text"
          placeholder="Enter Your Username"
          fullWidth
          required
        />
        <div style={{ padding: 5 }}></div>
        <TextField
          label="Password"
          placeholder="Enter Your Password"
          type="password"
          fullWidth
          required
        />
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Button
            style={btnstyle}
            type="submit"
            color="primary"
            variant="contained"
            fullWidth
            onClick={handleClick}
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
