const REQUIRED_FIELDS = {
  companyName: "Company Name",
  roleId: "Role",
  skillSet: "Skill Set",
  applyDate: "Date of Application",
  portalId: "Application Source",
  url: "Job Link",
  status: "Status",
};

export const isHttpUrl = (value) => {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

// Returns a message per invalid field, or {} when the form is valid.
export const validateApplication = (formData) => {
  const errors = {};
  for (const [field, label] of Object.entries(REQUIRED_FIELDS)) {
    if (!String(formData[field] ?? "").trim()) {
      errors[field] = `${label} is required.`;
    }
  }
  if (!errors.url && !isHttpUrl(formData.url.trim())) {
    errors.url = "Enter a full link starting with http:// or https://.";
  }
  return errors;
};

export const getRequestError = (error, fallback) => {
  if (!error.response) {
    return "Unable to connect to the server. Please try again.";
  }
  const { message, errors } = error.response.data ?? {};
  // ASP.NET Core validation errors arrive as { errors: { Field: ["..."] } }
  return message || Object.values(errors ?? {}).flat().join(" ") || fallback;
};
