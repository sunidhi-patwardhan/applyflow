import {
  Alert,
  Avatar,
  Box,
  Button,
  Container,
  Paper,
  Skeleton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import NavBar from "../components/NavBar";
import { useProfile, useUpdateProfile } from "../services/queries/queries";
import { getRequestError } from "../utils/applicationForm";
import { resizePicture, validateProfile } from "../utils/profile";
import { getInitials } from "../utils/session";

const TEXT_FIELDS = [
  "firstName",
  "lastName",
  "phoneNumber",
  "location",
  "jobTitle",
  "linkedInUrl",
];

const gridSx = {
  display: "grid",
  gap: 2.5,
  gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "1fr 1fr" },
};

function DetailsForm({ profile }) {
  const [formData, setFormData] = useState({
    ...Object.fromEntries(
      TEXT_FIELDS.map((name) => [name, profile[name] ?? ""]),
    ),
    profilePicture: profile.profilePicture,
  });
  const [errors, setErrors] = useState({});
  const { mutate, isPending, isSuccess, error, reset } = useUpdateProfile();

  const setField = (name, value) => {
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    reset();
  };

  const field = (name, helperText) => ({
    value: formData[name],
    error: Boolean(errors[name]),
    helperText: errors[name] ?? helperText,
    fullWidth: true,
    onChange: (event) => setField(name, event.target.value),
  });

  const handlePicture = async (event) => {
    const [file] = event.target.files;
    // Lets the same file be picked again after it is removed.
    event.target.value = "";
    if (!file) return;
    try {
      setField("profilePicture", await resizePicture(file));
    } catch {
      setErrors((current) => ({
        ...current,
        profilePicture: "This file could not be read. Choose a JPG or PNG.",
      }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isPending) return;
    const newErrors = validateProfile(formData);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    // The server expects null, not an empty text, for details left blank.
    mutate({
      ...Object.fromEntries(
        TEXT_FIELDS.map((name) => [name, formData[name].trim() || null]),
      ),
      profilePicture: formData.profilePicture,
    });
  };

  return (
    <Paper
      variant="outlined"
      component="form"
      noValidate
      onSubmit={handleSubmit}
      sx={{ p: { xs: 2.5, sm: 4 } }}
    >
      <Stack spacing={3}>
        <Stack direction="row" spacing={2.5} alignItems="center">
          <Avatar
            src={formData.profilePicture ?? undefined}
            alt="Your profile picture"
            sx={{
              width: 88,
              height: 88,
              fontSize: "1.8rem",
              fontWeight: 600,
              bgcolor: "primary.main",
              color: "primary.contrastText",
            }}
          >
            {getInitials(`${formData.firstName} ${formData.lastName}`)}
          </Avatar>
          <Box>
            <Stack direction="row" flexWrap="wrap" gap={1}>
              <Button component="label" variant="outlined">
                {formData.profilePicture ? "Change picture" : "Add picture"}
                <Box
                  component="input"
                  type="file"
                  accept="image/*"
                  onChange={handlePicture}
                  // Hidden from view but still reachable with the keyboard.
                  sx={{
                    position: "absolute",
                    inset: 0,
                    opacity: 0,
                    cursor: "pointer",
                    "&::file-selector-button": { cursor: "pointer" },
                  }}
                />
              </Button>
              {formData.profilePicture && (
                <Button
                  color="inherit"
                  onClick={() => setField("profilePicture", null)}
                >
                  Remove
                </Button>
              )}
            </Stack>
            {errors.profilePicture && (
              <Typography role="alert" variant="body2" color="error" mt={1}>
                {errors.profilePicture}
              </Typography>
            )}
          </Box>
        </Stack>

        <Box sx={gridSx}>
          <TextField
            label="First name"
            autoComplete="given-name"
            required
            {...field("firstName")}
          />
          <TextField
            label="Last name"
            autoComplete="family-name"
            required
            {...field("lastName")}
          />
          <TextField
            label="Email"
            value={profile.email}
            fullWidth
            slotProps={{ input: { readOnly: true } }}
            helperText="You log in with this email, so it can't be changed here."
          />
          <TextField
            label="Phone number"
            type="tel"
            autoComplete="tel"
            {...field("phoneNumber")}
          />
          <TextField
            label="Location"
            placeholder="City, country"
            slotProps={{ htmlInput: { maxLength: 100 } }}
            {...field("location")}
          />
          <TextField
            label="Current job title"
            autoComplete="organization-title"
            slotProps={{ htmlInput: { maxLength: 100 } }}
            {...field("jobTitle")}
          />
          <TextField
            label="LinkedIn profile"
            type="url"
            placeholder="https://www.linkedin.com/in/your-name"
            slotProps={{ htmlInput: { maxLength: 300 } }}
            sx={{ gridColumn: "1 / -1" }}
            {...field("linkedInUrl")}
          />
        </Box>

        {error && (
          <Alert severity="error">
            {getRequestError(error, "Your profile could not be saved.")}
          </Alert>
        )}
        {isSuccess && <Alert severity="success">Profile saved.</Alert>}
        <Button
          type="submit"
          variant="contained"
          loading={isPending}
          sx={{ alignSelf: "flex-start" }}
        >
          Save profile
        </Button>
      </Stack>
    </Paper>
  );
}

export default function Profile() {
  const { data, isError, isFetching, refetch } = useProfile();

  return (
    <>
      <NavBar />
      <Container component="main" maxWidth="md" sx={{ py: 4 }}>
        <Stack spacing={3}>
          <Typography component="h1" variant="h5">
            My profile
          </Typography>
          {data && <DetailsForm profile={data} />}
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
              We couldn&apos;t load your profile.
            </Alert>
          )}
          {!data && !isError && (
            <Skeleton
              variant="rounded"
              height={480}
              role="status"
              aria-label="Loading your profile"
            />
          )}
        </Stack>
      </Container>
    </>
  );
}
