import * as React from "react";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import { Link as RouterLink } from "react-router-dom";
import { Avatar, Button, Link, TextField, Typography } from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import theme from "../utils/theme";

const Register = () => {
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
    const firstname = document.querySelector('input[type="text"]').value;
    const lastname = document.querySelector('input[type="text"]').value;
    const username = document.querySelector('input[type="text"]').value;
    const password = document.querySelector('input[type="password"]').value;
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

      <Paper style={paperStyle}>
        <Grid align="center">
          <Avatar>
            <LockOutlinedIcon style={{ color: theme.palette.primary.main }} />
          </Avatar>
          <h2>Register</h2>
        </Grid>
        <TextField
          label="Firstname"
          type="text"
          placeholder="Enter Your First Name"
          fullWidth
          required
        />
        <div style={{ padding: 5 }}></div>
        <TextField
          label="Lastname"
          type="text"
          placeholder="Enter Your Last Name"
          fullWidth
          required
        />
        <div style={{ padding: 5 }}></div>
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
            login
          </Link>
        </Typography>
      </Paper>
    </Grid>
  );
};

export default Register;
