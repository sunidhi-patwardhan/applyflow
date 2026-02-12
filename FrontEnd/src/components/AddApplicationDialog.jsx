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

const STATUS_OPTIONS = [
  "Applied",
  "HR",
  "Technical",
  "Offer",
  "Rejected",
  "Withdrawn",
];

const SOURCE_OPTIONS = [
  "LinkedIn",
  "Referral",
  "Career Page",
  "Company Website",
  "Other",
];

export default function AddApplicationDialog({ open, onClose }) {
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
            <MenuItem value="Frontend Engineer">Frontend Developer</MenuItem>
            <MenuItem value="Backend Engineer">Backend Developer</MenuItem>
            <MenuItem value="Full Stack Engineer">
              Full Stack Developer
            </MenuItem>
          </TextField>

          <TextField
            label="Date of Application"
            type="date"
            fullWidth
            required
            InputLabelProps={{ shrink: true }}
          />

          <TextField label="Application Source" select fullWidth required>
            {SOURCE_OPTIONS.map((source) => (
              <MenuItem key={source} value={source}>
                {source}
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
