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

export default function DeleteAppDialog({ open, onClose, applicationId }) {
  const { mutate: deleteApplication, isPending } = useDeleteApplication();
  const [errorMessage, setErrorMessage] = useState("");

  const handleClose = () => {
    if (isPending) return;
    setErrorMessage("");
    onClose();
  };

  const handleDelete = () => {
    setErrorMessage("");
    deleteApplication(applicationId, {
      onSuccess: onClose,
      onError: (error) =>
        setErrorMessage(
          getRequestError(error, "Could not delete the application."),
        ),
    });
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>Confirm Deletion</DialogTitle>
      <DialogContent>
        <Typography>
          Are you sure you want to delete this application?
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
          disabled={isPending}
          onClick={handleDelete}
        >
          {isPending ? "Deleting..." : "Delete"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
