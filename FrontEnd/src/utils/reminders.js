export const REMINDER_DAYS = 7;

const STORAGE_KEY = "followUps";
const DAY = 24 * 60 * 60 * 1000;

const daysSince = (date, today) =>
  Math.round((Date.parse(today) - Date.parse(date)) / DAY);

// The local calendar date as yyyy-mm-dd, the format the API uses.
export const toDateString = (date) =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");

// Applications still at "Applied" with no news for a week, longest wait first.
// followUps maps an application id to the date the user last followed up.
export const getReminders = (applications, followUps, today) =>
  applications
    .filter((app) => app.status === "Applied")
    .map((app) => ({
      ...app,
      daysWaiting: daysSince(app.applyDate, today),
      followedUpDays: followUps[app.id]
        ? daysSince(followUps[app.id], today)
        : null,
    }))
    .filter(
      ({ daysWaiting, followedUpDays }) =>
        daysWaiting >= REMINDER_DAYS &&
        (followedUpDays === null || followedUpDays >= REMINDER_DAYS),
    )
    .sort((a, b) => b.daysWaiting - a.daysWaiting);

// shortcut: follow-ups are saved in this browser only, move them to the
// application record when users need them on several devices.
export const readFollowUps = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
  } catch {
    return {};
  }
};

export const saveFollowUps = (followUps) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(followUps));

export const clearFollowUps = () => localStorage.removeItem(STORAGE_KEY);
