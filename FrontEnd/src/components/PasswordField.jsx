import { useState } from "react";
import { IconButton, InputAdornment, TextField } from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

export default function PasswordField(props) {
  const [visible, setVisible] = useState(false);

  return (
    <TextField
      label="Password"
      placeholder="Enter Your Password"
      type={visible ? "text" : "password"}
      fullWidth
      required
      // Edge draws its own eye icon, which would sit next to ours
      sx={{ "& input::-ms-reveal": { display: "none" } }}
      slotProps={{
        input: {
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                aria-label={visible ? "Hide password" : "Show password"}
                onClick={() => setVisible(!visible)}
                onMouseDown={(event) => event.preventDefault()}
                edge="end"
              >
                {visible ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
      {...props}
    />
  );
}
