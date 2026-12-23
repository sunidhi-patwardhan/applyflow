const REQUIRED_FIELDS = {
  companyName: "Company Name",
  roleId: "Role",
  skillSet: "Skill Set",
  applyDate: "Date of Application",
  portalId: "Application Source",
  url: "Job Link",
  status: "Status",
};

const isHttpUrl = (value) => {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

// Returns a message describing the first problem, or "" when the form is valid.
export const validateApplication = (formData) => {
  const missing = Object.keys(REQUIRED_FIELDS)
    .filter((field) => !String(formData[field] ?? "").trim())
    .map((field) => REQUIRED_FIELDS[field]);

  if (missing.length > 0) return `Please fill in: ${missing.join(", ")}.`;
  if (!isHttpUrl(formData.url.trim())) {
    return "Job Link must be a full web address starting with http:// or https://.";
  }
  return "";
};

export const getRequestError = (error, fallback) => {
  if (!error.response) {
    return "Unable to connect to the server. Please try again.";
  }
  const { message, errors } = error.response.data ?? {};
  // ASP.NET Core validation errors arrive as { errors: { Field: ["..."] } }
  return message || Object.values(errors ?? {}).flat().join(" ") || fallback;
};
