import { Box } from "@mui/material";
import AppCard from "./AppCard";
import DashboardSummary from "./DashboardSummary";
import { sheetSx } from "../utils/theme";

const app = (id, companyName, status, details) => ({
  id,
  companyName,
  status,
  url: "#",
  skillSet: "",
  applyDate: "2026-01-12",
  ...details,
});

const SAMPLE = [
  app(1, "Northwind", "Technical", { notes: "System design round on Thursday." }),
  app(2, "Contoso", "Offer", {
    applyDate: "2026-01-06",
    notes: "Reply to the offer by Friday.",
  }),
  app(3, "Fabrikam", "HR"),
  app(4, "Tailspin", "Applied"),
  app(5, "Litware", "Applied"),
  app(6, "Proseware", "Rejected"),
];

const layer = (rotate, sx) => ({
  transform: `rotate(${rotate}deg)`,
  "& > .MuiPaper-root": sheetSx,
  ...sx,
});

// The real dashboard components with sample data, laid out like paper on a desk.
export default function ProductPreview({ showSummary = true }) {
  return (
    <Box
      inert
      role="img"
      aria-label="Sample ApplyFlow application cards, one of them with an offer"
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
        rowGap: 2.5,
        textAlign: "left",
      }}
    >
      {showSummary && (
        <Box sx={layer(-1.5, { gridColumn: "1 / -1" })}>
          <DashboardSummary applications={SAMPLE} />
        </Box>
      )}
      <Box
        sx={layer(-3, {
          gridColumn: showSummary ? "1 / 7" : "1 / 10",
          display: { xs: "none", sm: "block" },
          mt: 1,
        })}
      >
        <AppCard
          data={SAMPLE[0]}
          roleName="Frontend Developer"
          portalName="LinkedIn"
        />
      </Box>
      <Box
        sx={layer(2.5, {
          gridColumn: { xs: "2 / -1", sm: showSummary ? "7 / 13" : "4 / 13" },
          mt: { xs: 0, sm: showSummary ? 4 : 0 },
        })}
      >
        <AppCard
          data={SAMPLE[1]}
          roleName="Backend Developer"
          portalName="Referral"
        />
      </Box>
    </Box>
  );
}
