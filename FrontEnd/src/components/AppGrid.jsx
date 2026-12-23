import { useState } from "react";
import AddAppDialog from "./AddAppDialog";
import AppCard from "./AppCard";
import AppCardSkeleton from "./AppCardSkeleton";
import { Button, Stack, TablePagination } from "@mui/material";
import { useApplications } from "../services/queries/queries";

export default function AppGrid() {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const { data: applications, isLoading } = useApplications();

  const rows = applications || [];
  // Deleting the last item on a page can leave the page number out of range.
  const lastPage = Math.max(0, Math.ceil(rows.length / rowsPerPage) - 1);
  const currentPage = Math.min(page, lastPage);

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
      <Stack direction="row" useFlexGap flexWrap="wrap" spacing={2}>
        {isLoading
          ? Array.from({ length: 5 }, (_, i) => <AppCardSkeleton key={i} />)
          : rows
              .slice(
                currentPage * rowsPerPage,
                currentPage * rowsPerPage + rowsPerPage,
              )
              .map((app) => <AppCard key={app.id} data={app} />)}
      </Stack>
      {rows.length > 0 && (
        <TablePagination
          component="div"
          count={rows.length}
          page={currentPage}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[10, 25, 50]}
          labelRowsPerPage="Applications per page:"
        />
      )}
    </Stack>
  );
}
