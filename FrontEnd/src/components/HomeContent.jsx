import {
  Box,
  Button,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";
import AppCard from "./AppCard";
import FaqList from "./FaqList";
import Logo from "./Logo";
import ProductPreview from "./ProductPreview";
import { getCurrentUser } from "../utils/session";
import { sheetSx } from "../utils/theme";

const FEATURES = [
  {
    title: "See every stage on a board",
    text: "Move each application from Applied to Technical, HR and Offer as things progress.",
  },
  {
    title: "Know how your search is going",
    text: "Totals and a status chart show what is active, what is closed and where you have offers.",
  },
  {
    title: "Find any application fast",
    text: "Search by company, filter by status and sort by date when a recruiter calls.",
  },
  {
    title: "Keep the details together",
    text: "Store the job link, skills, source and your notes with the application they belong to.",
  },
];

// The same application at each step, so the card itself shows what changes.
const STEPS = [
  {
    title: "Add a job",
    text: "Enter the company, role and job link when you apply.",
    status: "Applied",
  },
  {
    title: "Update its status",
    text: "Change the stage each time you hear back.",
    status: "Technical",
  },
  {
    title: "Follow up",
    text: "Check your board to see which applications need attention.",
    status: "Offer",
  },
];

const FAQS = [
  {
    question: "Does ApplyFlow apply to jobs for me?",
    answer:
      "No. You apply as usual, on any job site or company page, and use ApplyFlow to keep track of it.",
  },
  {
    question: "Which job sites does it work with?",
    answer:
      "Any of them. You add each job yourself and choose a source, such as LinkedIn, Indeed, Naukri, a referral or a company website.",
  },
  {
    question: "Can other users see my applications?",
    answer: "No. Your applications only appear when you log in to your account.",
  },
  {
    question: "Can I use it on my phone?",
    answer: "Yes. ApplyFlow runs in your phone's browser, with nothing to install.",
  },
];

const sectionSx = { py: { xs: 9, md: 15 }, scrollMarginTop: 64 };

const splitSx = {
  display: "grid",
  gap: { xs: 4, md: 8 },
  gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "4fr 7fr" },
};

export default function HomeContent() {
  const cta = getCurrentUser()
    ? { to: "/dashboard", label: "Open dashboard" }
    : { to: "/register", label: "Get started" };

  return (
    <>
      <Box component="main">
        <Box sx={{ bgcolor: "desk.main", overflow: "clip" }}>
          <Container
            maxWidth="xl"
            sx={{
              py: { xs: 7, md: 9 },
              display: "grid",
              gap: { xs: 6, lg: 9 },
              alignItems: "center",
              gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "5fr 6fr" },
            }}
          >
            <Box>
              <Typography variant="h1">
                Know where every job application stands
              </Typography>
              <Typography
                color="text.secondary"
                sx={{ mt: 3, mb: 4, fontSize: "1.2rem", maxWidth: "44ch" }}
              >
                Keep each role, interview stage and note in one place, instead
                of digging through emails and spreadsheets.
              </Typography>
              <Button
                component={Link}
                to={cta.to}
                variant="contained"
                size="large"
              >
                {cta.label}
              </Button>
            </Box>
            <ProductPreview />
          </Container>
        </Box>

        <Container id="features" maxWidth="lg" sx={{ ...sectionSx, ...splitSx }}>
          <Typography variant="h2">
            Everything about your job search, organised
          </Typography>
          <Box component="dl" sx={{ m: 0 }}>
            {FEATURES.map(({ title, text }) => (
              <Box
                key={title}
                sx={{
                  py: 3,
                  display: "grid",
                  gap: { xs: 0.5, sm: 4 },
                  gridTemplateColumns: { xs: "1fr", sm: "2fr 3fr" },
                  borderTop: 1,
                  borderColor: "divider",
                }}
              >
                <Typography component="dt" variant="h6">
                  {title}
                </Typography>
                <Typography component="dd" color="text.secondary" m={0}>
                  {text}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>

        <Box id="how-it-works" sx={{ bgcolor: "desk.main", scrollMarginTop: 64 }}>
          <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
            <Typography variant="h2" mb={6}>
              How it works
            </Typography>
            <Box
              component="ol"
              sx={{
                m: 0,
                p: 0,
                listStyle: "none",
                display: "grid",
                gap: { xs: 5, md: 4 },
                gridTemplateColumns: {
                  xs: "minmax(0, 1fr)",
                  md: "repeat(3, minmax(0, 1fr))",
                },
              }}
            >
              {STEPS.map(({ title, text, status }, index) => (
                <Box key={title} component="li">
                  <Box inert aria-hidden sx={{ "& > .MuiPaper-root": sheetSx }}>
                    <AppCard
                      data={{
                        companyName: "Contoso",
                        applyDate: "2026-01-06",
                        skillSet: "",
                        url: "#",
                        status,
                      }}
                      roleName="Backend Developer"
                      portalName="Referral"
                    />
                  </Box>
                  <Typography component="h3" variant="h6" mt={3} mb={0.5}>
                    {index + 1}. {title}
                  </Typography>
                  <Typography color="text.secondary">{text}</Typography>
                </Box>
              ))}
            </Box>
          </Container>
        </Box>

        <Container id="faq" maxWidth="lg" sx={{ ...sectionSx, ...splitSx }}>
          <Typography variant="h2">Questions</Typography>
          <FaqList faqs={FAQS} />
        </Container>
      </Box>

      <Box
        component="footer"
        sx={{ bgcolor: "board.main", color: "board.contrastText" }}
      >
        <Container maxWidth="lg" sx={{ pt: { xs: 8, md: 12 }, pb: 4 }}>
          <Typography variant="h1" component="h2" maxWidth="14ch" mb={4}>
            Start tracking your job search
          </Typography>
          <Button
            component={Link}
            to={cta.to}
            variant="contained"
            size="large"
            sx={{
              bgcolor: "board.contrastText",
              color: "board.main",
              "&:hover": { bgcolor: "board.contrastText", opacity: 0.9 },
            }}
          >
            {cta.label}
          </Button>
          <Stack
            direction="row"
            flexWrap="wrap"
            justifyContent="space-between"
            alignItems="center"
            gap={2}
            sx={{ mt: { xs: 8, md: 12 } }}
          >
            <Logo />
            <Typography variant="body2">
              © {new Date().getFullYear()} ApplyFlow
            </Typography>
          </Stack>
        </Container>
      </Box>
    </>
  );
}
