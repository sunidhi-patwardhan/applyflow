import {
  Alert,
  Box,
  Button,
  Container,
  Paper,
  Skeleton,
  Snackbar,
  Stack,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { Link } from "react-router-dom";
import NavBar from "../components/NavBar";
import {
  useApplications,
  useReminders,
  useRoles,
} from "../services/queries/queries";
import { REMINDER_DAYS } from "../utils/reminders";

const daysAgo = (days) => `${days} ${days === 1 ? "day" : "days"} ago`;

export default function Reminders() {
  const { data, isError, isFetching, refetch } = useApplications();
  const { data: roles } = useRoles();
  const { reminders, setFollowedUp } = useReminders();
  const [toast, setToast] = useState({ open: false });

  const closeToast = (event, reason) => {
    if (reason !== "clickaway") setToast({ ...toast, open: false });
  };

  return (
    <>
      <NavBar />
      <Container component="main" maxWidth="md" sx={{ py: 4 }}>
        <Typography component="h1" variant="h5">
          Reminders
        </Typography>
        <Typography color="text.secondary" mt={0.5} mb={3}>
          Jobs you applied for {REMINDER_DAYS} or more days ago that are still
          marked as Applied.
        </Typography>

        {!data && isError && (
          <Alert
            severity="error"
            action={
              <Button
                color="inherit"
                size="small"
                loading={isFetching}
                onClick={() => refetch()}
              >
                Retry
              </Button>
            }
          >
            We couldn&apos;t load your reminders.
          </Alert>
        )}
        {!data && !isError && (
          <Skeleton
            variant="rounded"
            height={240}
            role="status"
            aria-label="Loading your reminders"
          />
        )}
        {data && reminders.length === 0 && (
          <Paper variant="outlined" sx={{ py: 8, px: 3, textAlign: "center" }}>
            <Typography component="h2" variant="h6" gutterBottom>
              Nothing to follow up
            </Typography>
            <Typography color="text.secondary" mb={3}>
              Applications show up here when they have had no reply for a week.
            </Typography>
            <Button component={Link} to="/dashboard" variant="contained">
              Go to dashboard
            </Button>
          </Paper>
        )}
        {reminders.length > 0 && (
          <Paper
            variant="outlined"
            component="ul"
            sx={{ m: 0, px: { xs: 2.5, sm: 3 }, py: 0, listStyle: "none" }}
          >
            {reminders.map((app) => (
              <Stack
                key={app.id}
                component="li"
                direction={{ xs: "column", sm: "row" }}
                alignItems={{ sm: "center" }}
                gap={2}
                sx={{
                  py: 2.5,
                  "& + &": { borderTop: 1, borderColor: "divider" },
                }}
              >
                <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                  <Typography
                    component="h2"
                    variant="h6"
                    sx={{ overflowWrap: "anywhere" }}
                  >
                    {app.companyName}
                  </Typography>
                  <Typography variant="body2">
                    {roles?.find((role) => role.id === app.roleId)?.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Applied {daysAgo(app.daysWaiting)}
                    {app.followedUpDays !== null &&
                      `, followed up ${daysAgo(app.followedUpDays)}`}
                  </Typography>
                </Box>
                <Stack direction="row" gap={1} flexShrink={0}>
                  <Button
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open the ${app.companyName} job page`}
                  >
                    Open job
                  </Button>
                  <Button
                    variant="outlined"
                    aria-label={`I followed up with ${app.companyName}`}
                    onClick={() => {
                      const undo = setFollowedUp(app.id);
                      setToast({ open: true, name: app.companyName, undo });
                    }}
                  >
                    I followed up
                  </Button>
                </Stack>
              </Stack>
            ))}
          </Paper>
        )}
      </Container>
      <Snackbar
        open={toast.open}
        autoHideDuration={6000}
        onClose={closeToast}
        message={`We'll remind you about ${toast.name} again in ${REMINDER_DAYS} days`}
        action={
          <Button
            color="inherit"
            size="small"
            onClick={() => {
              toast.undo();
              setToast({ ...toast, open: false });
            }}
          >
            Undo
          </Button>
        }
      />
    </>
  );
}
