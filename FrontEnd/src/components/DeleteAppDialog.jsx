import {
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useDeleteApplication } from "../services/queries/queries";
import { getRequestError } from "../utils/applicationForm";

export default function DeleteAppDialog({
  application,
  open,
  onClose,
  onDeleted,
}) {
  const { mutate: deleteApplication, isPending } = useDeleteApplication();
  const [errorMessage, setErrorMessage] = useState("");

  const handleClose = () => {
    if (isPending) return;
    setErrorMessage("");
    onClose();
  };

  const handleDelete = () => {
    setErrorMessage("");
    deleteApplication(application.id, {
      onSuccess: onDeleted,
      onError: (error) =>
        setErrorMessage(
          getRequestError(error, "Could not delete the application."),
        ),
    });
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>Delete application?</DialogTitle>
      <DialogContent>
        <Typography>
          Your application to <strong>{application?.companyName}</strong> will be
          permanently deleted.
        </Typography>
        {errorMessage && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {errorMessage}
          </Alert>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} color="inherit" disabled={isPending}>
          Cancel
        </Button>
        <Button
          variant="contained"
          color="error"
          loading={isPending}
          onClick={handleDelete}
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
}
