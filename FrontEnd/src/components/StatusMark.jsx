import { Box } from "@mui/material";
import { STATUS_COLOR } from "../utils/applications";

// Pie slices from the top: a quarter, half and three quarters of the circle.
const SLICE = {
  Applied: "M7 7V.75A6.25 6.25 0 0 1 13.25 7Z",
  Technical: "M7 7V.75A6.25 6.25 0 0 1 7 13.25Z",
  HR: "M7 7V.75A6.25 6.25 0 1 1 .75 7Z",
};

// Shows the stage by shape as well as colour. Always sits beside its name.
export default function StatusMark({ status, sx }) {
  return (
    <Box
      component="svg"
      viewBox="0 0 14 14"
      aria-hidden
      sx={{
        width: 14,
        height: 14,
        flexShrink: 0,
        color: STATUS_COLOR[status],
        ...sx,
      }}
    >
      <circle
        cx="7"
        cy="7"
        r="6.25"
        fill={status === "Offer" ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray={status === "Withdrawn" ? "2.4 1.53" : undefined}
      />
      {SLICE[status] && <path d={SLICE[status]} fill="currentColor" />}
      {status === "Rejected" && (
        <path d="M2.6 2.6 11.4 11.4" stroke="currentColor" strokeWidth="1.5" />
      )}
    </Box>
  );
}
