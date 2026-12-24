import {
  Box,
  ButtonBase,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import StatusMark from "./StatusMark";
import { countByStatus, IN_PROGRESS, STATUS_COLOR } from "../utils/applications";

const BAR_HEIGHT = 88;

// Sized by its own width, not the screen: the landing page shows it smaller.
const MEDIUM = "@container (min-width: 480px)";
const WIDE = "@container (min-width: 800px)";

const itemSx = {
  display: "flex",
  flexDirection: "column",
  alignItems: "stretch",
  justifyContent: "flex-end",
  width: "100%",
  height: "100%",
  p: 1,
  borderRadius: 1,
  textAlign: "left",
};

// A filter button, or plain content where there is nothing to filter.
function Item({ filter, selected, onSelect, children, ...props }) {
  if (!onSelect) {
    return (
      <Box sx={itemSx} {...props}>
        {children}
      </Box>
    );
  }
  return (
    <ButtonBase
      aria-pressed={selected === filter}
      onClick={() => onSelect(filter)}
      sx={{
        ...itemSx,
        "&:hover": { bgcolor: "action.hover" },
        "&[aria-pressed=true]": {
          bgcolor: "rgba(var(--mui-palette-primary-mainChannel) / 0.12)",
          boxShadow: "inset 0 0 0 1.5px var(--mui-palette-primary-main)",
        },
      }}
      {...props}
    >
      {children}
    </ButtonBase>
  );
}

// With onSelect, each figure and bar filters the list by its status.
export default function DashboardSummary({ applications, selected, onSelect }) {
  const counts = countByStatus(applications);
  const total = applications.length;
  const max = Math.max(1, ...Object.values(counts));

  const figures = [
    { label: "Total", filter: "", value: total },
    {
      label: IN_PROGRESS,
      filter: IN_PROGRESS,
      value: counts.Applied + counts.Technical + counts.HR,
    },
    { label: "Offers", filter: "Offer", value: counts.Offer },
    { label: "Rejected", filter: "Rejected", value: counts.Rejected },
  ];

  return (
    <Paper variant="outlined" sx={{ containerType: "inline-size" }}>
      <Box sx={{ display: "grid", [WIDE]: { gridTemplateColumns: "2fr 3fr" } }}>
        <Box
          sx={{
            p: 2,
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 1,
            borderBottom: 1,
            borderColor: "divider",
            [MEDIUM]: { gridTemplateColumns: "repeat(4, 1fr)" },
            [WIDE]: {
              gridTemplateColumns: "repeat(2, 1fr)",
              borderBottom: 0,
              borderRight: 1,
              borderColor: "divider",
            },
          }}
        >
          {figures.map(({ label, filter, value }) => (
            <Item
              key={label}
              filter={filter}
              selected={selected}
              onSelect={onSelect}
            >
              <Typography
                component="span"
                sx={{
                  fontSize: "2.5rem",
                  fontWeight: 600,
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                }}
              >
                {value}
              </Typography>
              <Typography
                component="span"
                variant="body2"
                color="text.secondary"
              >
                {label}
              </Typography>
            </Item>
          ))}
        </Box>

        <Box sx={{ p: 2 }}>
          <Typography component="h2" variant="h6" px={1} mb={1}>
            Applications by status
          </Typography>
          <Box
            component="ul"
            sx={{
              m: 0,
              p: 0,
              listStyle: "none",
              display: "grid",
              gap: 0.5,
              gridTemplateColumns: "repeat(3, 1fr)",
              [MEDIUM]: { gridTemplateColumns: "repeat(6, 1fr)" },
            }}
          >
            {Object.entries(counts).map(([status, count]) => (
              <Box key={status} component="li" sx={{ minWidth: 0 }}>
                <Tooltip
                  title={`${Math.round((count / (total || 1)) * 100)}% of applications`}
                >
                  <Item
                    filter={status}
                    selected={selected}
                    onSelect={onSelect}
                  >
                    <Typography
                      component="span"
                      variant="body2"
                      fontFamily="fontFamilyMono"
                    >
                      {count}
                    </Typography>
                    <Box
                      component="span"
                      sx={{
                        height: Math.max(2, (count / max) * BAR_HEIGHT),
                        mt: 0.5,
                        mb: 1,
                        borderRadius: "3px 3px 0 0",
                        bgcolor: STATUS_COLOR[status],
                      }}
                    />
                    <Stack
                      component="span"
                      direction="row"
                      alignItems="center"
                      spacing={0.75}
                    >
                      <StatusMark
                        status={status}
                        sx={{ width: 12, height: 12 }}
                      />
                      <Typography
                        component="span"
                        variant="body2"
                        fontSize="0.8rem"
                        noWrap
                      >
                        {status}
                      </Typography>
                    </Stack>
                  </Item>
                </Tooltip>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Paper>
  );
}
