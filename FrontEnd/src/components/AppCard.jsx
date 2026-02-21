import { Paper, Typography, Stack, Chip, Divider } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import DeleteAppDialog from "./DeleteAppDialog";
import EditAppDialog from "./EditAppDialog";
import { useState } from "react";

const statusColor = {
  Applied: "default",
  HR: "info",
  Technical: "warning",
  Offer: "success",
  Rejected: "error",
  Withdrawn: "secondary",
};

const ROLE_MAP = {
  1: "Backend Developer",
  2: "Frontend Developer",
  3: "Full Stack Developer",
  4: "Software Architect",
  5: "Technical Lead",
  6: "Project Manager",
};

const PORTAL_MAP = {
  1: "LinkedIn",
  2: "Indeed",
  3: "Naukri",
  4: "Company Website",
  5: "Referral",
  6: "Other",
};

const formatDate = (d) => {
  if (!d) return "";
  const parsed = new Date(d);
  return Number.isNaN(parsed.getTime()) ? d : parsed.toLocaleDateString();
};

export default function AppCard({ data }) {
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
        height: "100%",
        "&:hover": { bgcolor: "grey.50" },
      }}
    >
      <Stack spacing={1}>
        <Stack direction="row" justifyContent="space-between" spacing={2}>
          <Stack spacing={0.5}>
            <Typography fontWeight={600}>{data.companyName}</Typography>

            <Typography>{ROLE_MAP[data.roleId]}</Typography>
          </Stack>
          <Chip
            label={data.status}
            size="small"
            color={statusColor[data.status]}
          />
          <EditIcon
            color="action"
            fontSize="small"
            sx={{ cursor: "pointer" }}
            onClick={() => setOpen(true)}
          />
          <EditAppDialog
            data={data}
            open={open}
            onClose={() => setOpen(false)}
          />
          <DeleteIcon
            color="error"
            fontSize="small"
            sx={{ cursor: "pointer" }}
            onClick={() => setOpenDelete(true)}
          />
          <DeleteAppDialog
            applicationId={data.id}
            open={openDelete}
            onClose={() => setOpenDelete(false)}
          />
        </Stack>

        <Typography variant="body2" color="text.secondary">
          {data.roleName}
        </Typography>

        <Typography variant="caption" color="text.secondary">
          {data.skillSet}
        </Typography>

        <Typography variant="caption" color="text.secondary">
          {data.url ? (
            <a href={data.url} target="_blank" rel="noopener noreferrer">
              {data.url.length > 30 ? `${data.url.slice(0, 30)}...` : data.url}
            </a>
          ) : (
            "N/A"
          )}
        </Typography>

        <Divider />

        <Typography variant="caption" color="text.secondary">
          Source: {PORTAL_MAP[data.portalId]}
        </Typography>

        <Typography variant="caption" color="text.secondary">
          Applied Date: {formatDate(data.applyDate)}
        </Typography>
        <Divider />

        <Typography variant="caption" color="text.secondary">
          Notes: {data.notes || "N/A"}
        </Typography>
      </Stack>
    </Paper>
  );
}
