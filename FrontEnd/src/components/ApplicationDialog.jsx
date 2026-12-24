import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";
import { useState } from "react";
import {
  useCreateApplication,
  usePortals,
  useRoles,
  useUpdateApplication,
} from "../services/queries/queries";
import { getRequestError, validateApplication } from "../utils/applicationForm";
import { STATUS_OPTIONS } from "../utils/applications";

// en-CA formats a local date as yyyy-mm-dd, which date inputs need
const today = () => new Date().toLocaleDateString("en-CA");

// Mounted each time the dialog opens, so it always starts from fresh values.
function ApplicationForm({ application, mutation, onClose, onSaved }) {
  const [formData, setFormData] = useState({
    companyName: application?.companyName ?? "",
    roleId: application?.roleId ?? "",
    portalId: application?.portalId ?? "",
    applyDate: application?.applyDate ?? today(),
    url: application?.url ?? "",
    status: application?.status ?? "Applied",
    skillSet: application?.skillSet ?? "",
    notes: application?.notes ?? "",
  });
  const [errors, setErrors] = useState({});
  const [requestError, setRequestError] = useState("");

  const roles = useRoles();
  const portals = usePortals();
  const { mutate, isPending } = mutation;

  const field = (name) => ({
    name,
    fullWidth: true,
    value: formData[name],
    error: Boolean(errors[name]),
    helperText: errors[name],
    onChange: (event) => {
      setFormData({ ...formData, [name]: event.target.value });
      setErrors({ ...errors, [name]: undefined });
    },
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isPending) return;
    setRequestError("");

    const validationErrors = validateApplication(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const data = {
      ...formData,
      roleId: Number(formData.roleId),
      portalId: Number(formData.portalId),
      url: formData.url.trim(),
    };
    mutate(application ? { id: application.id, data } : data, {
      onSuccess: onSaved,
      onError: (error) =>
        setRequestError(
          getRequestError(error, "Could not save the application."),
        ),
    });
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      noValidate
      sx={{ display: "flex", flexDirection: "column", minHeight: 0 }}
    >
      <DialogContent>
        <Stack spacing={2} mt={1}>
          {requestError && <Alert severity="error">{requestError}</Alert>}
          {(roles.isError || portals.isError) && (
            <Alert
              severity="error"
              action={
                <Button
                  color="inherit"
                  size="small"
                  onClick={() => {
                    roles.refetch();
                    portals.refetch();
                  }}
                >
                  Retry
                </Button>
              }
            >
              Could not load the role and source lists.
            </Alert>
          )}
          <TextField
            label="Company Name"
            placeholder="e.g. Google"
            required
            slotProps={{ htmlInput: { maxLength: 200 } }}
            {...field("companyName")}
          />
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField label="Role" select required {...field("roleId")}>
              {(roles.data ?? []).map((role) => (
                <MenuItem key={role.id} value={role.id}>
                  {role.name}
                </MenuItem>
              ))}
            </TextField>
            <TextField label="Status" select required {...field("status")}>
              {STATUS_OPTIONS.map((status) => (
                <MenuItem key={status} value={status}>
                  {status}
                </MenuItem>
              ))}
            </TextField>
          </Stack>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              label="Date of Application"
              type="date"
              required
              slotProps={{ inputLabel: { shrink: true } }}
              {...field("applyDate")}
            />
            <TextField
              label="Application Source"
              select
              required
              {...field("portalId")}
            >
              {(portals.data ?? []).map((portal) => (
                <MenuItem key={portal.id} value={portal.id}>
                  {portal.name}
                </MenuItem>
              ))}
            </TextField>
          </Stack>
          <TextField
            label="Job Link"
            type="url"
            placeholder="https://company.com/jobs/123"
            required
            slotProps={{ htmlInput: { maxLength: 2000 } }}
            {...field("url")}
          />
          <TextField
            label="Skill Set"
            placeholder="e.g. React, Node.js, Python"
            required
            slotProps={{ htmlInput: { maxLength: 500 } }}
            {...field("skillSet")}
            helperText={errors.skillSet ?? "Separate skills with commas"}
          />
          <TextField
            label="Notes"
            placeholder="Optional notes or follow-up reminders"
            multiline
            rows={3}
            slotProps={{ htmlInput: { maxLength: 4000 } }}
            {...field("notes")}
          />
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} color="inherit" disabled={isPending}>
          Cancel
        </Button>
        <Button type="submit" variant="contained" loading={isPending}>
          Save application
        </Button>
      </DialogActions>
    </Box>
  );
}

export default function ApplicationDialog({
  application,
  open,
  onClose,
  onSaved,
}) {
  const create = useCreateApplication();
  const update = useUpdateApplication();
  const mutation = application ? update : create;

  const handleClose = (event, reason) => {
    // A stray click outside must not throw away a half-filled form.
    if (mutation.isPending || reason === "backdropClick") return;
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      aria-labelledby="application-dialog-title"
    >
      <DialogTitle id="application-dialog-title">
        {application ? "Edit application" : "Add application"}
      </DialogTitle>
      <ApplicationForm
        application={application}
        mutation={mutation}
        onClose={onClose}
        onSaved={onSaved}
      />
    </Dialog>
  );
}
