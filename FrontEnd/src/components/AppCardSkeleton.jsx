import { Paper, Skeleton, Stack } from "@mui/material";

export default function AppCardSkeleton() {
  return (
    <Paper variant="outlined" sx={{ p: 2.5 }}>
      <Stack spacing={1.5}>
        <Skeleton variant="text" width="60%" height={32} />
        <Skeleton variant="text" width="70%" />
        <Skeleton variant="text" width="50%" />
        <Skeleton variant="rounded" width={110} height={30} />
      </Stack>
    </Paper>
  );
}
