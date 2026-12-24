import {
  Alert,
  Box,
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Paper,
  Skeleton,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import DashboardSummary from "../components/DashboardSummary";
import NavBar from "../components/NavBar";
import StatusMark from "../components/StatusMark";
import { STATUS_OPTIONS } from "../utils/applications";
import { addApplication, fetchOverview } from "../utils/mockOverview";

const panelsSx = {
  display: "grid",
  gap: 3,
  gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "3fr 2fr" },
};

const formatDate = (iso, options) =>
  new Date(iso).toLocaleString(undefined, options);

function Panel({ title, children }) {
  return (
    <Paper
      variant="outlined"
      component="section"
      sx={{ p: { xs: 2.5, sm: 3 } }}
    >
      <Typography component="h2" variant="h6" mb={2}>
        {title}
      </Typography>
      {children}
    </Paper>
  );
}

function Rows({ items, renderItem }) {
  return (
    <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none" }}>
      {items.map((item) => (
        <Stack
          key={item.id}
          component="li"
          direction="row"
          alignItems="center"
          spacing={2}
          sx={{ py: 1.5, borderTop: 1, borderColor: "divider" }}
        >
          {renderItem(item)}
        </Stack>
      ))}
    </Box>
  );
}

function Interviews({ interviews }) {
  if (!interviews.length) {
    return (
      <Typography color="text.secondary">
        No interviews coming up. They will show here once you have a date.
      </Typography>
    );
  }
  return (
    <Rows
      items={interviews}
      renderItem={({ at, companyName, round, place }) => (
        <>
          <Box sx={{ width: 52, flexShrink: 0 }}>
            <Typography fontSize="1.9rem" fontWeight={600} lineHeight={1}>
              {formatDate(at, { day: "numeric" })}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {formatDate(at, { month: "short" })}
            </Typography>
          </Box>
          <Box sx={{ minWidth: 0, flexGrow: 1 }}>
            <Typography fontWeight={600}>{companyName}</Typography>
            <Typography variant="body2" color="text.secondary">
              {round}, {place}
            </Typography>
          </Box>
          <Typography
            fontFamily="fontFamilyMono"
            fontSize="0.9rem"
            whiteSpace="nowrap"
          >
            {formatDate(at, { hour: "numeric", minute: "2-digit" })}
          </Typography>
        </>
      )}
    />
  );
}

function Pipeline({ applications }) {
  return (
    <Panel title="Pipeline">
      <Box
        sx={{
          display: "grid",
          gap: 3,
          gridTemplateColumns: {
            xs: "repeat(2, minmax(0, 1fr))",
            sm: "repeat(3, minmax(0, 1fr))",
            lg: "repeat(6, minmax(0, 1fr))",
          },
        }}
      >
        {STATUS_OPTIONS.map((status) => {
          const items = applications.filter((app) => app.status === status);
          return (
            <Box key={status}>
              <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                sx={{ pb: 1, borderBottom: 1, borderColor: "text.primary" }}
              >
                <StatusMark status={status} />
                <Typography component="h3" fontWeight={600} flexGrow={1}>
                  {status}
                </Typography>
                <Typography variant="body2" fontFamily="fontFamilyMono">
                  {items.length}
                </Typography>
              </Stack>
              {items.map((app) => (
                <Box key={app.id} sx={{ mt: 1.5 }}>
                  <Typography>{app.companyName}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {app.role}
                  </Typography>
                </Box>
              ))}
            </Box>
          );
        })}
      </Box>
    </Panel>
  );
}

function LoadingState() {
  return (
    <Stack spacing={3} role="status" aria-label="Loading your overview">
      <Skeleton variant="rounded" height={230} />
      <Box sx={panelsSx}>
        <Skeleton variant="rounded" height={360} />
        <Skeleton variant="rounded" height={360} />
      </Box>
      <Skeleton variant="rounded" height={260} />
    </Stack>
  );
}

// Render only while open, so every opening starts with an empty form.
function AddDialog({ onClose, onAdd }) {
  const [values, setValues] = useState({
    companyName: "",
    role: "",
    status: "Applied",
  });
  const [submitted, setSubmitted] = useState(false);

  const field = (name, message) => {
    const error = submitted && !values[name].trim();
    return {
      name,
      fullWidth: true,
      required: true,
      value: values[name],
      error,
      helperText: error ? message : undefined,
      onChange: (event) =>
        setValues({ ...values, [name]: event.target.value }),
    };
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    const companyName = values.companyName.trim();
    const role = values.role.trim();
    if (companyName && role) onAdd({ ...values, companyName, role });
  };

  return (
    <Dialog
      open
      fullWidth
      maxWidth="xs"
      aria-labelledby="add-title"
      onClose={(event, reason) => reason !== "backdropClick" && onClose()}
    >
      <form onSubmit={handleSubmit} noValidate>
        <DialogTitle id="add-title">Add application</DialogTitle>
        <DialogContent>
          <Stack spacing={2} mt={1}>
            <TextField
              label="Company"
              autoFocus
              {...field("companyName", "Enter the company name.")}
            />
            <TextField label="Role" {...field("role", "Enter the role.")} />
            <TextField label="Status" select {...field("status")}>
              {STATUS_OPTIONS.map((status) => (
                <MenuItem key={status} value={status}>
                  {status}
                </MenuItem>
              ))}
            </TextField>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button color="inherit" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="contained">
            Add application
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

export default function Overview() {
  const [params] = useSearchParams();
  const [isAdding, setIsAdding] = useState(false);
  const [toast, setToast] = useState({ open: false, text: "" });
  const queryClient = useQueryClient();

  const queryKey = ["overview", params.get("state")];
  const { data, isError, isFetching, isSuccess, refetch } = useQuery({
    queryKey,
    queryFn: () => fetchOverview(params.get("state")),
    retry: false,
    // Added applications live only in this cache, so never refetch over them.
    staleTime: Infinity,
  });

  const isEmpty = isSuccess && data.applications.length === 0;
  const addButton = (
    <Button
      variant="contained"
      startIcon={<AddIcon />}
      disabled={!isSuccess}
      onClick={() => setIsAdding(true)}
      sx={{ whiteSpace: "nowrap" }}
    >
      Add application
    </Button>
  );

  const handleAdd = (values) => {
    queryClient.setQueryData(queryKey, (overview) =>
      addApplication(overview, values),
    );
    setIsAdding(false);
    setToast({ open: true, text: `${values.companyName} added` });
  };

  return (
    <>
      <NavBar />
      <Container component="main" maxWidth="xl" sx={{ py: 4 }}>
        <Stack spacing={3}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            spacing={2}
          >
            <Typography component="h1" variant="h5">
              Overview
            </Typography>
            {!isEmpty && addButton}
          </Stack>

          {isError && (
            <Alert
              severity="error"
              action={
                <Button
                  color="inherit"
                  size="small"
                  loading={isFetching}
                  onClick={() => refetch()}
                >
                  Try again
                </Button>
              }
            >
              Your overview could not be loaded.
            </Alert>
          )}
          {!isError && !isSuccess && <LoadingState />}
          {isEmpty && (
            <Paper variant="outlined" sx={{ py: 8, px: 3, textAlign: "center" }}>
              <Typography component="h2" variant="h5" gutterBottom>
                No applications yet
              </Typography>
              <Typography color="text.secondary" mb={3}>
                Add the first job you applied for to start tracking your
                progress.
              </Typography>
              {addButton}
            </Paper>
          )}
          {isSuccess && !isEmpty && (
            <>
              <DashboardSummary applications={data.applications} />
              <Box sx={panelsSx}>
                <Panel title="Upcoming interviews">
                  <Interviews interviews={data.interviews} />
                </Panel>
                <Panel title="Recent activity">
                  <Rows
                    items={data.activity.slice(0, 6)}
                    renderItem={({ text, status, at }) => (
                      <>
                        <StatusMark status={status} />
                        <Typography flexGrow={1}>{text}</Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          whiteSpace="nowrap"
                        >
                          {formatDate(at, { day: "numeric", month: "short" })}
                        </Typography>
                      </>
                    )}
                  />
                </Panel>
              </Box>
              <Pipeline applications={data.applications} />
            </>
          )}
        </Stack>
      </Container>

      {isAdding && (
        <AddDialog onClose={() => setIsAdding(false)} onAdd={handleAdd} />
      )}
      <Snackbar
        open={toast.open}
        autoHideDuration={4000}
        onClose={() => setToast({ ...toast, open: false })}
        message={toast.text}
      />
    </>
  );
}
