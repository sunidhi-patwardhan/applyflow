export const STATUS_OPTIONS = [
  "Applied",
  "Technical",
  "HR",
  "Offer",
  "Rejected",
  "Withdrawn",
];

export const STATUS_COLOR = {
  Applied: "primary.main",
  Technical: "primary.main",
  HR: "primary.main",
  Offer: "success.main",
  Rejected: "error.main",
  Withdrawn: "text.secondary",
};

// A filter that covers every status still waiting for a decision.
export const IN_PROGRESS = "In progress";
const isInProgress = (status) => ["Applied", "Technical", "HR"].includes(status);

export const countByStatus = (applications) =>
  Object.fromEntries(
    STATUS_OPTIONS.map((status) => [
      status,
      applications.filter((app) => app.status === status).length,
    ]),
  );

// Dates are ISO strings (yyyy-mm-dd), so they sort correctly as text.
const SORTERS = {
  newest: (a, b) => b.applyDate.localeCompare(a.applyDate),
  oldest: (a, b) => a.applyDate.localeCompare(b.applyDate),
  company: (a, b) => a.companyName.localeCompare(b.companyName),
};

export const filterApplications = (applications, { search, status, sort }) => {
  const term = search.trim().toLowerCase();
  return applications
    .filter(
      (app) =>
        app.companyName.toLowerCase().includes(term) &&
        (!status ||
          app.status === status ||
          (status === IN_PROGRESS && isInProgress(app.status))),
    )
    .sort(SORTERS[sort]);
};
