// Mock data for the /overview page. Dates are relative to today, so the
// upcoming interviews never go out of date.
const daysFromNow = (days, hour = 10, minute = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
};

const application = (id, companyName, role, status, daysAgo) => ({
  id,
  companyName,
  role,
  status,
  appliedAt: daysFromNow(-daysAgo),
});

const buildOverview = () => ({
  applications: [
    application(1, "Northwind", "Frontend Developer", "Applied", 1),
    application(2, "Contoso", "React Engineer", "Applied", 3),
    application(3, "Litware", "UI Engineer", "Applied", 4),
    application(4, "Tailspin", "Full Stack Developer", "HR", 7),
    application(5, "Proseware", "Web Developer", "HR", 9),
    application(6, "Fabrikam", "Senior Frontend Developer", "Technical", 14),
    application(7, "Adatum", "Product Engineer", "Technical", 16),
    application(8, "Wingtip", "Frontend Lead", "Offer", 28),
    application(9, "Fourth Coffee", "Web Developer", "Rejected", 21),
    application(10, "Lucerne", "Design Engineer", "Rejected", 30),
    application(11, "Trey Research", "UI Developer", "Withdrawn", 24),
  ],
  interviews: [
    { id: 1, companyName: "Tailspin", round: "HR call", place: "Phone", at: daysFromNow(1, 10, 30) },
    { id: 2, companyName: "Fabrikam", round: "Technical interview", place: "Google Meet", at: daysFromNow(2, 14) },
    { id: 3, companyName: "Adatum", round: "System design", place: "Zoom", at: daysFromNow(5, 11) },
    { id: 4, companyName: "Proseware", round: "HR call", place: "Microsoft Teams", at: daysFromNow(8, 16) },
  ],
  activity: [
    { id: 1, text: "Applied to Northwind", status: "Applied", at: daysFromNow(-1, 9) },
    { id: 2, text: "Wingtip made you an offer", status: "Offer", at: daysFromNow(-2, 17) },
    { id: 3, text: "Fabrikam moved to Technical", status: "Technical", at: daysFromNow(-3, 12) },
    { id: 4, text: "Applied to Contoso", status: "Applied", at: daysFromNow(-3, 9) },
    { id: 5, text: "Fourth Coffee turned you down", status: "Rejected", at: daysFromNow(-5, 15) },
  ],
});

let failNext = true;

// state comes from the address: /overview?state=loading, empty or error.
// "error" fails every other request, so Try again works.
export const fetchOverview = async (state) => {
  if (state === "loading") return new Promise(() => {});
  await new Promise((resolve) => setTimeout(resolve, 600));
  if (state === "error") {
    const shouldFail = failNext;
    failNext = !failNext;
    if (shouldFail) throw new Error("Mock request failed");
  }
  if (state === "empty") return { applications: [], interviews: [], activity: [] };
  return buildOverview();
};

export const addApplication = (overview, { companyName, role, status }) => {
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  return {
    ...overview,
    applications: [
      { id, companyName, role, status, appliedAt: now },
      ...overview.applications,
    ],
    activity: [
      { id, text: `Added ${companyName}`, status, at: now },
      ...overview.activity,
    ],
  };
};
