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
import { usePortals, useRoles } from "../services/queries/queries";

const STATUS_OPTIONS = [
  "Applied",
  "HR",
  "Technical",
  "Offer",
  "Rejected",
  "Withdrawn",
];

export default function AddApplicationDialog({ open, onClose }) {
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
          />
          <TextField label="Role" select fullWidth required>
            {ROLE_OPTIONS?.map((role) => (
              <MenuItem key={role.id} value={role.name}>
                {role.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Date of Application"
            type="date"
            fullWidth
            required
            InputLabelProps={{ shrink: true }}
          />
          <TextField label="Application Source" select fullWidth required>
            {PORTAL_OPTIONS?.map((portal) => (
              <MenuItem key={portal.id} value={portal.name}>
                {portal.name}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="Job Link"
            placeholder="https://company.com/jobs/123"
            fullWidth
            required
          />
          <TextField
            label="Status"
            select
            fullWidth
            required
            defaultValue="Applied"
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
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button variant="contained">Save Application</Button>
      </DialogActions>
    </Dialog>
  );
}
