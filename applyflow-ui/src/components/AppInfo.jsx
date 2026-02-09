import { useState } from "react";
import AddApplicationDialog from "../components/AddApplicationDialog";
import {
  Button,
  Stack,
  Table,
  TableContainer,
  Typography,
  Paper,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";

export default function AppInfo() {
  const [open, setOpen] = useState(false);
  return (
    <Stack sx={{ width: "100%", px: 4, py: 4 }}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 4 }}
      >
        <Typography variant="h4">ApplyFlow</Typography>
        <Button variant="contained" onClick={() => setOpen(true)}>
          + Add Application
        </Button>
        <AddApplicationDialog open={open} onClose={() => setOpen(false)} />
      </Stack>
      <Stack sx={{ width: "100%", overflowX: "auto" }}>
        <TableContainer component={Paper}>
          <Table sx={{ width: "100%" }}>
            <TableHead>
              <TableRow>
                <TableCell>Company</TableCell>
                <TableCell>Job Role</TableCell>
                <TableCell>Date Applied</TableCell>
                <TableCell>Application Source</TableCell>
                <TableCell>Job Link</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Notes</TableCell>
                <TableCell>Edit</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell>Google</TableCell>
                <TableCell>Software Engineer</TableCell>
                <TableCell>2024-01-15</TableCell>
                <TableCell>Applied</TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
                <TableCell>
                  <Button variant="outlined" color="primary" size="small">
                    Edit
                  </Button>
                  <Button variant="outlined" color="secondary" size="small">
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Stack>
    </Stack>
  );
}
