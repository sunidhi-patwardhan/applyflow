import {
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
  useCreateApplication,
} from "../services/queries/queries";
import { useState } from "react";

const STATUS_OPTIONS = [
  "Applied",
  "HR",
  "Technical",
  "Offer",
  "Rejected",
  "Withdrawn",
];

export default function AddAppDialog({ open, onClose }) {
  const [formData, setFormData] = useState({
    companyName: "",
    roleId: "",
    portalId: "",
    applyDate: "",
    url: "",
    status: "Applied",
    skillSet: "",
    notes: "",
  });

  const buildPayload = () => ({
    companyName: formData.companyName,
    roleId: Number(formData.roleId),
    portalId: Number(formData.portalId),
    applyDate: formData.applyDate,
    url: formData.url,
    status: formData.status,
    skillSet: formData.skillSet,
    notes: formData.notes,
  });

  const {
    data: PORTAL_OPTIONS,
    isLoading: PORTALS_LOADING,
    error: PORTALS_ERROR,
  } = usePortals();

  const {
    data: ROLE_OPTIONS,
    isLoading: ROLES_LOADING,
    error: ROLES_ERROR,
  } = useRoles();

  const { mutate: createApplication } = useCreateApplication();

  const handleSave = () => {
    const applicationData = buildPayload();
    createApplication(applicationData);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Add Job Application</DialogTitle>

      <DialogContent>
        <Stack spacing={2} mt={1}>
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
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button variant="contained" onClick={handleSave}>
          Save Application
        </Button>
      </DialogActions>
    </Dialog>
  );
}
