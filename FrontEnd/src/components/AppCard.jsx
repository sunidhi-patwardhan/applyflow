import {
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { useState } from "react";
import StatusMark from "./StatusMark";
import { STATUS_OPTIONS } from "../utils/applications";

const formatDate = (date) =>
  // The time part keeps the date local; a bare date is read as UTC.
  new Date(`${date}T00:00`).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

function StatusMenu({ data, onStatusChange }) {
  const [anchorEl, setAnchorEl] = useState(null);

  return (
    <>
      <Button
        size="small"
        variant="outlined"
        color="inherit"
        startIcon={<StatusMark status={data.status} />}
        endIcon={<ExpandMoreIcon />}
        aria-haspopup="menu"
        aria-label={`Status: ${data.status}. Change status`}
        onClick={(event) => setAnchorEl(event.currentTarget)}
        sx={{ borderColor: "divider", borderRadius: 1 }}
      >
        {data.status}
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
      >
        {STATUS_OPTIONS.map((status) => (
          <MenuItem
            key={status}
            selected={status === data.status}
            onClick={() => {
              setAnchorEl(null);
              onStatusChange(data, status);
            }}
          >
            <StatusMark status={status} sx={{ mr: 1.5 }} />
            {status}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

export default function AppCard({
  data,
  roleName,
  portalName,
  onEdit,
  onDelete,
  onStatusChange,
  ...paperProps
}) {
  return (
    <Paper
      variant="outlined"
      {...paperProps}
      sx={{
        p: 2.5,
        display: "flex",
        flexDirection: "column",
        gap: 1.5,
        minWidth: 0,
        transition: "border-color 150ms",
        "&:hover": { borderColor: "text.secondary" },
      }}
    >
      <Stack direction="row" spacing={1.5} alignItems="flex-start">
        <Box sx={{ minWidth: 0, flexGrow: 1 }}>
          <Typography component="h3" variant="h6" fontSize="1.25rem" noWrap>
            {data.companyName}
          </Typography>
          <Typography variant="body2" noWrap>
            {roleName}
          </Typography>
        </Box>
        {data.status === "Offer" && (
          <Box
            aria-hidden
            sx={{
              px: 1,
              border: 2,
              borderRadius: 0.5,
              color: "success.main",
              fontWeight: 600,
              transform: "rotate(-6deg)",
            }}
          >
            Offer
          </Box>
        )}
      </Stack>

      {data.skillSet && (
        <Typography variant="body2" sx={{ overflowWrap: "anywhere" }}>
          {data.skillSet}
        </Typography>
      )}

      {data.notes && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            overflowWrap: "anywhere",
          }}
        >
          {data.notes}
        </Typography>
      )}

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mt: "auto", pt: 1.5, borderTop: "1px dashed", borderColor: "divider" }}
      >
        Applied{" "}
        <Box component="span" fontFamily="fontFamilyMono" fontSize="0.8rem">
          {formatDate(data.applyDate)}
        </Box>
        {portalName && ` via ${portalName}`}
      </Typography>

      <Stack
        direction="row"
        flexWrap="wrap"
        alignItems="center"
        justifyContent="space-between"
        gap={0.5}
      >
        <StatusMenu data={data} onStatusChange={onStatusChange} />
        <Stack direction="row">
          <Tooltip title="View job">
            <IconButton
              href={data.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View job at ${data.companyName} (opens in a new tab)`}
            >
              <OpenInNewIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton
              aria-label={`Edit ${data.companyName}`}
              onClick={() => onEdit(data)}
            >
              <EditOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton
              aria-label={`Delete ${data.companyName}`}
              onClick={() => onDelete(data)}
            >
              <DeleteOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>
    </Paper>
  );
}
