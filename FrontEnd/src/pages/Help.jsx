import {
  Alert,
  Button,
  Container,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import FaqList from "../components/FaqList";
import NavBar from "../components/NavBar";
import { useSendFeedback } from "../services/queries/queries";
import { getRequestError } from "../utils/applicationForm";

const MAX_LENGTH = 2000;

const FAQS = [
  {
    question: "What do the statuses mean?",
    answer:
      "Applied means you are waiting for a reply. Technical and HR are the interview stages, and Offer means you got the job offer. Use Rejected or Withdrawn when an application is over.",
  },
  {
    question: "How do I change an application's status?",
    answer:
      "On the dashboard, open the status menu on its card. In the Board view you can also drag the card to another column.",
  },
  {
    question: "When does an application show up in Reminders?",
    answer:
      "When it has been marked as Applied for 7 days or more. Choose \"I followed up\" to hide it for another 7 days. This is saved in the browser you are using.",
  },
  {
    question: "Can I change my email address?",
    answer: "Not yet. You log in with your email, so it can't be edited.",
  },
];

export default function Help() {
  const [message, setMessage] = useState("");
  const [messageError, setMessageError] = useState("");
  const { mutate, isPending, isSuccess, error, reset } = useSendFeedback();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isPending) return;
    if (!message.trim()) {
      setMessageError("Write a message first.");
      return;
    }
    mutate({ message: message.trim() }, { onSuccess: () => setMessage("") });
  };

  return (
    <>
      <NavBar />
      <Container component="main" maxWidth="md" sx={{ py: 4 }}>
        <Typography component="h1" variant="h5" mb={3}>
          Help and feedback
        </Typography>
        <FaqList faqs={FAQS} />

        <Paper
          variant="outlined"
          component="form"
          noValidate
          onSubmit={handleSubmit}
          sx={{ mt: 4, p: { xs: 2.5, sm: 4 } }}
        >
          <Stack spacing={2.5}>
            <div>
              <Typography component="h2" variant="h6">
                Send us feedback
              </Typography>
              <Typography color="text.secondary">
                Report a problem or tell us what would make ApplyFlow better.
              </Typography>
            </div>
            <TextField
              label="Your message"
              multiline
              minRows={4}
              required
              fullWidth
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                setMessageError("");
                reset();
              }}
              error={Boolean(messageError)}
              helperText={messageError || `${message.length} of ${MAX_LENGTH}`}
              slotProps={{ htmlInput: { maxLength: MAX_LENGTH } }}
            />
            {error && (
              <Alert severity="error">
                {getRequestError(error, "Your message could not be sent.")}
              </Alert>
            )}
            {isSuccess && (
              <Alert severity="success">
                Thank you, your feedback was sent.
              </Alert>
            )}
            <Button
              type="submit"
              variant="contained"
              loading={isPending}
              sx={{ alignSelf: "flex-start" }}
            >
              Send feedback
            </Button>
          </Stack>
        </Paper>
      </Container>
    </>
  );
}
