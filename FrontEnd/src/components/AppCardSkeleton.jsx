import { Paper, Stack, Skeleton, Divider } from "@mui/material";

export default function AppCardSkeleton() {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
        height: "100%",
      }}
    >
      <Stack spacing={1}>
        {/* Header row */}
        <Stack direction="row" justifyContent="space-between">
          <Skeleton variant="text" width="60%" height={28} />
          <Skeleton variant="rounded" width={60} height={24} />
        </Stack>

        {/* Role */}
        <Skeleton variant="text" width="80%" height={22} />

        <Divider />

        {/* Meta */}
        <Skeleton variant="text" width="70%" height={18} />
        <Skeleton variant="text" width="50%" height={18} />
      </Stack>
    </Paper>
  );
}
