import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function FaqList({ faqs }) {
  return (
    <Box>
      {faqs.map(({ question, answer }) => (
        <Accordion
          key={question}
          disableGutters
          square
          elevation={0}
          sx={{
            bgcolor: "transparent",
            borderTop: 1,
            borderColor: "divider",
            "&::before": { display: "none" },
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            sx={{ px: 0, py: 1 }}
          >
            <Typography component="span" variant="h6">
              {question}
            </Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ px: 0, pb: 3 }}>
            <Typography color="text.secondary" maxWidth="60ch">
              {answer}
            </Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
}
