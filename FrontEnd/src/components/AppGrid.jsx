import {
  Alert,
  Box,
  Button,
  InputAdornment,
  MenuItem,
  Paper,
  Snackbar,
  Stack,
  TablePagination,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import { useRef, useState } from "react";
import AppBoard from "./AppBoard";
import AppCard from "./AppCard";
import AppCardSkeleton from "./AppCardSkeleton";
import ApplicationDialog from "./ApplicationDialog";
import DashboardSummary from "./DashboardSummary";
import DeleteAppDialog from "./DeleteAppDialog";
import {
  useApplications,
  usePortals,
  useRoles,
  useUpdateApplication,
} from "../services/queries/queries";
import { getRequestError } from "../utils/applicationForm";
import {
  filterApplications,
  IN_PROGRESS,
  STATUS_OPTIONS,
} from "../utils/applications";

const NO_FILTERS = { search: "", status: "", sort: "newest" };

const gridSx = {
  display: "grid",
  gap: 2,
  gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 290px), 1fr))",
};

const nameById = (options, id) =>
  options?.find((option) => option.id === id)?.name ?? "";

export default function AppGrid() {
  const [view, setView] = useState("cards");
  const [filters, setFilters] = useState(NO_FILTERS);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  // "application" is kept while a dialog closes, so its text does not flicker.
  const [dialog, setDialog] = useState({ type: "", application: null });
  const [toast, setToast] = useState({ open: false });
  const toolbarRef = useRef(null);

  const { data, isLoading, isError, isFetching, refetch } = useApplications();
  const { data: roles, refetch: refetchRoles } = useRoles();
  const { data: portals, refetch: refetchPortals } = usePortals();
  const { mutate: updateApplication } = useUpdateApplication();

  const applications = data ?? [];
  const isBoard = view === "board";
  // The board already has a column per status, so the status filter is hidden.
  const rows = filterApplications(
    applications,
    isBoard ? { ...filters, status: "" } : filters,
  );
  // Deleting the last item on a page can leave the page number out of range.
  const lastPage = Math.max(0, Math.ceil(rows.length / rowsPerPage) - 1);
  const currentPage = Math.min(page, lastPage);

  const showToast = (text, severity = "success") =>
    setToast({ open: true, text, severity });
  const closeToast = (event, reason) => {
    if (reason !== "clickaway") setToast({ ...toast, open: false });
  };
  const closeDialog = () => setDialog({ ...dialog, type: "" });
  const openAdd = () => setDialog({ type: "form", application: null });

  const setFilter = (name) => (event) => {
    setFilters({ ...filters, [name]: event.target.value });
    setPage(0);
  };

  // Clicking the selected figure again clears it. The board ignores the status
  // filter, so this always shows the cards.
  const handleSummarySelect = (status) => {
    const isSelected = !isBoard && filters.status === status;
    setFilters({ ...filters, status: isSelected ? "" : status });
    setPage(0);
    setView("cards");
    // On a phone the cards sit below the fold, so bring them into view.
    if (window.innerWidth < 900) toolbarRef.current.scrollIntoView();
  };

  const handleStatusChange = (app, status) => {
    if (app.status === status) return;
    const { companyName, roleId, portalId, applyDate, url, skillSet, notes } =
      app;
    updateApplication(
      {
        id: app.id,
        data: {
          companyName,
          roleId,
          portalId,
          applyDate,
          url,
          skillSet,
          notes,
          status,
        },
      },
      {
        onSuccess: () => showToast(`${companyName} moved to ${status}`),
        onError: (error) =>
          showToast(
            getRequestError(error, "Could not change the status."),
            "error",
          ),
      },
    );
  };

  const renderCard = (app, props) => (
    <AppCard
      key={app.id}
      data={app}
      roleName={nameById(roles, app.roleId)}
      portalName={nameById(portals, app.portalId)}
      onEdit={(application) => setDialog({ type: "form", application })}
      onDelete={(application) => setDialog({ type: "delete", application })}
      onStatusChange={handleStatusChange}
      {...props}
    />
  );

  const renderResults = () => {
    if (rows.length === 0) {
      return (
        <Stack alignItems="center" spacing={1} py={6}>
          <Typography>No applications match your filters.</Typography>
          <Button onClick={() => setFilters(NO_FILTERS)}>Clear filters</Button>
        </Stack>
      );
    }
    if (isBoard) {
      return (
        <AppBoard
          applications={rows}
          renderCard={renderCard}
          onStatusChange={handleStatusChange}
        />
      );
    }
    return (
      <>
        <Box sx={gridSx}>
          {rows
            .slice(currentPage * rowsPerPage, (currentPage + 1) * rowsPerPage)
            .map((app) => renderCard(app))}
        </Box>
        <TablePagination
          component="div"
          count={rows.length}
          page={currentPage}
          onPageChange={(event, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(event) => {
            setRowsPerPage(parseInt(event.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[10, 25, 50]}
          labelRowsPerPage="Per page:"
        />
      </>
    );
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <Box sx={gridSx} aria-busy="true" aria-label="Loading applications">
          {Array.from({ length: 6 }, (_, i) => (
            <AppCardSkeleton key={i} />
          ))}
        </Box>
      );
    }
    if (isError && !data) {
      return (
        <Alert
          severity="error"
          action={
            <Button
              color="inherit"
              size="small"
              loading={isFetching}
              onClick={() => {
                refetch();
                refetchRoles();
                refetchPortals();
              }}
            >
              Retry
            </Button>
          }
        >
          We couldn&apos;t load your applications.
        </Alert>
      );
    }
    if (applications.length === 0) {
      return (
        <Paper variant="outlined" sx={{ py: 8, px: 3, textAlign: "center" }}>
          <Typography component="h2" variant="h5" gutterBottom>
            Add your first application
          </Typography>
          <Typography color="text.secondary" mb={3}>
            Save a job you&apos;ve applied for and follow it from first contact
            to offer.
          </Typography>
          <Button variant="contained" startIcon={<AddIcon />} onClick={openAdd}>
            Add application
          </Button>
        </Paper>
      );
    }
    return (
      <>
        <DashboardSummary
          applications={applications}
          selected={isBoard ? undefined : filters.status || undefined}
          onSelect={handleSummarySelect}
        />
        <Stack
          ref={toolbarRef}
          direction={{ xs: "column", md: "row" }}
          spacing={2}
          alignItems={{ md: "center" }}
          sx={{ scrollMarginTop: 80 }}
        >
          <TextField
            size="small"
            type="search"
            placeholder="Search by company"
            value={filters.search}
            onChange={setFilter("search")}
            sx={{ flexGrow: 1 }}
            slotProps={{
              htmlInput: { "aria-label": "Search by company" },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              },
            }}
          />
          <Stack direction="row" spacing={2}>
            {!isBoard && (
              <TextField
                select
                size="small"
                label="Status"
                value={filters.status}
                onChange={setFilter("status")}
                sx={{ minWidth: 130, flexGrow: 1 }}
                slotProps={{
                  select: { displayEmpty: true },
                  inputLabel: { shrink: true },
                }}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value={IN_PROGRESS}>{IN_PROGRESS}</MenuItem>
                {STATUS_OPTIONS.map((status) => (
                  <MenuItem key={status} value={status}>
                    {status}
                  </MenuItem>
                ))}
              </TextField>
            )}
            <TextField
              select
              size="small"
              label="Sort by"
              value={filters.sort}
              onChange={setFilter("sort")}
              sx={{ minWidth: 150, flexGrow: 1 }}
            >
              <MenuItem value="newest">Newest first</MenuItem>
              <MenuItem value="oldest">Oldest first</MenuItem>
              <MenuItem value="company">Company A–Z</MenuItem>
            </TextField>
          </Stack>
          <ToggleButtonGroup
            exclusive
            size="small"
            value={view}
            onChange={(event, newView) => newView && setView(newView)}
            aria-label="View"
          >
            <ToggleButton value="cards" sx={{ px: 2 }}>
              Cards
            </ToggleButton>
            <ToggleButton value="board" sx={{ px: 2 }}>
              Board
            </ToggleButton>
          </ToggleButtonGroup>
        </Stack>
        {renderResults()}
      </>
    );
  };

  return (
    <Stack spacing={3}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        spacing={2}
      >
        <Typography component="h1" variant="h5">
          Your next role starts here
        </Typography>
        {applications.length > 0 && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={openAdd}
            sx={{ flexShrink: 0 }}
          >
            Add application
          </Button>
        )}
      </Stack>

      {renderContent()}

      <ApplicationDialog
        application={dialog.application}
        open={dialog.type === "form"}
        onClose={closeDialog}
        onSaved={() => {
          closeDialog();
          showToast("Application saved");
        }}
      />
      <DeleteAppDialog
        application={dialog.application}
        open={dialog.type === "delete"}
        onClose={closeDialog}
        onDeleted={() => {
          closeDialog();
          showToast("Application deleted");
        }}
      />
      <Snackbar
        open={toast.open}
        autoHideDuration={4000}
        onClose={closeToast}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={toast.severity}
          variant="filled"
          onClose={closeToast}
        >
          {toast.text}
        </Alert>
      </Snackbar>
    </Stack>
  );
}
