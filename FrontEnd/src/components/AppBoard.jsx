import { Box, Stack, Typography } from "@mui/material";
import { useState } from "react";
import StatusMark from "./StatusMark";
import { STATUS_OPTIONS } from "../utils/applications";

// Dragging is a mouse shortcut; the status menu on each card does the same job
// for keyboard and touch.
export default function AppBoard({ applications, renderCard, onStatusChange }) {
  const [dragOver, setDragOver] = useState("");

  const handleDrop = (event, status) => {
    event.preventDefault();
    setDragOver("");
    const id = event.dataTransfer.getData("text/plain");
    const app = applications.find((item) => item.id === id);
    if (app) onStatusChange(app, status);
  };

  return (
    <Box
      sx={{
        display: "grid",
        gridAutoFlow: "column",
        gridAutoColumns: "minmax(300px, 1fr)",
        gap: 2,
        overflowX: "auto",
        pb: 2,
      }}
    >
      {STATUS_OPTIONS.map((status) => {
        const items = applications.filter((app) => app.status === status);
        return (
          <Box
            key={status}
            component="section"
            aria-label={status}
            onDragOver={(event) => {
              event.preventDefault();
              setDragOver(status);
            }}
            onDragLeave={() => setDragOver("")}
            onDrop={(event) => handleDrop(event, status)}
            sx={{
              p: 1.5,
              minHeight: 260,
              borderRadius: 1,
              bgcolor: "desk.main",
              outline: dragOver === status ? "2px solid" : "none",
              outlineColor: "primary.main",
              outlineOffset: -2,
            }}
          >
            <Stack direction="row" alignItems="center" spacing={1} mb={1.5}>
              <StatusMark status={status} />
              <Typography component="h2" variant="body1" fontWeight={600}>
                {status}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {items.length}
              </Typography>
            </Stack>
            <Stack spacing={1.5}>
              {items.map((app) =>
                renderCard(app, {
                  draggable: true,
                  onDragStart: (event) =>
                    event.dataTransfer.setData("text/plain", app.id),
                }),
              )}
            </Stack>
          </Box>
        );
      })}
    </Box>
  );
}
