import {
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
  Stack,
} from "@mui/material";
import {
  usePortals,
  useRoles,
  useUpdateApplication,
} from "../services/queries/queries";
import { useState } from "react";
import { getRequestError, validateApplication } from "../utils/applicationForm";

const STATUS_OPTIONS = [
  "Applied",
  "HR",
  "Technical",
  "Offer",
  "Rejected",
  "Withdrawn",
];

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

export default function EditAppDialog({  data, open, onClose }) {
  const [formData, setFormData] = useState({
    companyName: data.companyName || "",
    roleId: data.roleId || "",
    portalId: data.portalId || "",
    applyDate: data.applyDate || "",
    url: data.url || "",
    status: data.status || "Applied",
    skillSet: data.skillSet || "",
    notes: data.notes || "",
  });
  const [errorMessage, setErrorMessage] = useState("");

  const buildPayload = () => ({
    companyName: formData.companyName,
    roleId: Number(formData.roleId),
    portalId: Number(formData.portalId),
    applyDate: formData.applyDate,
    url: formData.url.trim(),
    status: formData.status,
    skillSet: formData.skillSet,
    notes: formData.notes,
  });

  const { data: PORTAL_OPTIONS } = usePortals();
  const { data: ROLE_OPTIONS } = useRoles();
  const { mutate: updateApplication, isPending } = useUpdateApplication();

  const handleClose = () => {
    if (isPending) return;
    setErrorMessage("");
    onClose();
  };

  const handleSave = () => {
    const validationError = validateApplication(formData);
    setErrorMessage(validationError);
    if (validationError) return;

    updateApplication(
      { id: data.id, data: buildPayload() },
      {
        onSuccess: onClose,
        onError: (error) =>
          setErrorMessage(
            getRequestError(error, "Could not save the application."),
          ),
      },
    );
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Edit Job Application</DialogTitle>

      <DialogContent>
        <Stack spacing={2} mt={1}>
          {errorMessage && <Alert severity="error">{errorMessage}</Alert>}
          <TextField
            label="Company Name"
            placeholder="e.g. Google"
            fullWidth
            required
            value={formData.companyName}
            onChange={(e) =>
              setFormData({ ...formData, companyName: e.target.value })
            }
          />
          <TextField
            label="Role"
            select
            fullWidth
            required
            value={formData.roleId}
            onChange={(e) =>
              setFormData({ ...formData, roleId: e.target.value })
            }
          >
            {ROLE_OPTIONS?.map((role) => (
              <MenuItem key={role.id} value={role.id}>
                {role.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Skill Set"
            placeholder="e.g. React, Node.js, Python"
            fullWidth
            required
            value={formData.skillSet}
            onChange={(e) =>
              setFormData({ ...formData, skillSet: e.target.value })
            }
          />

          <TextField
            label="Date of Application"
            type="date"
            fullWidth
            required
            InputLabelProps={{ shrink: true }}
            value={formData.applyDate}
            onChange={(e) =>
              setFormData({ ...formData, applyDate: e.target.value })
            }
          />
          <TextField
            label="Application Source"
            select
            fullWidth
            required
            value={formData.portalId}
            onChange={(e) =>
              setFormData({ ...formData, portalId: e.target.value })
            }
          >
            {PORTAL_OPTIONS?.map((portal) => (
              <MenuItem key={portal.id} value={portal.id}>
                {portal.name}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="Job Link"
            placeholder="https://company.com/jobs/123"
            fullWidth
            required
            value={formData.url}
            onChange={(e) => setFormData({ ...formData, url: e.target.value })}
          />
          <TextField
            label="Status"
            select
            fullWidth
            required
            defaultValue="Applied"
            value={formData.status}
            onChange={(e) =>
              setFormData({ ...formData, status: e.target.value })
            }
          >
            {STATUS_OPTIONS.map((status) => (
              <MenuItem key={status} value={status}>
                {status}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="Notes"
            placeholder="Optional notes or follow-up reminders"
            fullWidth
            multiline
            rows={3}
            value={formData.notes}
            onChange={(e) =>
              setFormData({ ...formData, notes: e.target.value })
            }
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose} color="inherit" disabled={isPending}>
          Cancel
        </Button>
        <Button variant="contained" onClick={handleSave} disabled={isPending}>
          {isPending ? "Saving..." : "Save Application"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
