import { useState } from "react";
import AddAppDialog from "./AddAppDialog";
import AppCard from "./AppCard";
import AppCardSkeleton from "./AppCardSkeleton";
import { Button, Stack } from "@mui/material";
import { useApplications } from "../services/queries/queries";

export default function AppGrid() {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const { data: applications, isLoading } = useApplications();

  const rows = applications || [];

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  return (
    <Stack sx={{ width: "100%", px: 4, py: 4 }}>
      <Stack
        direction="row"
        justifyContent="right"
        alignItems="center"
        sx={{ mb: 4 }}
      >
        <Button variant="contained" onClick={() => setOpen(true)}>
          + Add Application
        </Button>
        <AddAppDialog open={open} onClose={() => setOpen(false)} />
      </Stack>
      <Stack direction="row" spacing={2}>
        {isLoading
          ? Array.from({ length: 5 }, (_, i) => <AppCardSkeleton key={i} />)
          : rows
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((app) => <AppCard key={app.id} data={app} />)}
      </Stack>
    </Stack>
  );
}
