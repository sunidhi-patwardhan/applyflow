import { Box, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Box
      component={Link}
      to="/"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1,
        color: "inherit",
        textDecoration: "none",
      }}
    >
      <img src="/favicon.svg" alt="" width={30} height={30} />
      <Typography component="span" fontWeight={600} fontSize="1.2rem">
        ApplyFlow
      </Typography>
    </Box>
  );
}
