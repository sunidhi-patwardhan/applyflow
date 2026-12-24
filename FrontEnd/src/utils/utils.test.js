import { Buffer } from "node:buffer";
import test from "node:test";
import assert from "node:assert/strict";
import { validateApplication } from "./applicationForm.js";
import { countByStatus, filterApplications } from "./applications.js";
import { addApplication, fetchOverview } from "./mockOverview.js";
import { validateProfile } from "./profile.js";
import { getReminders, toDateString } from "./reminders.js";
import { readToken } from "./session.js";

const apps = [
  { companyName: "Zeta", status: "HR", applyDate: "2026-01-05" },
  { companyName: "acme", status: "Offer", applyDate: "2026-03-01" },
  { companyName: "Acorn", status: "HR", applyDate: "2025-12-30" },
];
const names = (options) =>
  filterApplications(apps, { search: "", status: "", sort: "newest", ...options })
    .map((app) => app.companyName);

test("filters and sorts without changing the original list", () => {
  assert.deepEqual(names({}), ["acme", "Zeta", "Acorn"]);
  assert.deepEqual(names({ sort: "oldest" }), ["Acorn", "Zeta", "acme"]);
  assert.deepEqual(names({ search: " AC " }), ["acme", "Acorn"]);
  assert.deepEqual(names({ status: "HR", sort: "company" }), ["Acorn", "Zeta"]);
  assert.deepEqual(names({ status: "In progress" }), ["Zeta", "Acorn"]);
  assert.equal(apps[0].companyName, "Zeta");
});

test("counts every status, including empty ones", () => {
  const counts = countByStatus(apps);
  assert.equal(counts.HR, 2);
  assert.equal(counts.Rejected, 0);
});

test("reports each invalid field", () => {
  const valid = {
    companyName: "Acme",
    roleId: 1,
    skillSet: "React",
    applyDate: "2026-01-01",
    portalId: 1,
    url: "https://acme.test/job",
    status: "HR",
  };
  assert.deepEqual(validateApplication(valid), {});
  assert.deepEqual(
    Object.keys(validateApplication({ ...valid, companyName: " ", url: "javascript:alert(1)" })),
    ["companyName", "url"],
  );
});

test("profile details are optional but must be valid when given", () => {
  const profile = { firstName: "Sam", lastName: "Lee", phoneNumber: "", linkedInUrl: "" };
  assert.deepEqual(validateProfile(profile), {});
  assert.deepEqual(validateProfile({ ...profile, phoneNumber: "+91 98765-43210" }), {});
  assert.deepEqual(
    Object.keys(validateProfile({ firstName: " ", lastName: "", phoneNumber: "abc", linkedInUrl: "linkedin" })),
    ["firstName", "lastName", "phoneNumber", "linkedInUrl"],
  );
});

test("reminds about applications with no reply for a week", () => {
  const app = (id, applyDate, status = "Applied") => ({ id, applyDate, status });
  const list = [app("a", "2026-03-24"), app("b", "2026-03-25"), app("c", "2026-02-01"), app("d", "2026-02-01", "HR")];
  const ids = (followUps) => getReminders(list, followUps, "2026-03-31").map((r) => r.id);
  assert.deepEqual(ids({}), ["c", "a"]);
  assert.deepEqual(ids({ c: "2026-03-25" }), ["a"]);
  assert.deepEqual(ids({ c: "2026-03-24" }), ["c", "a"]);
  assert.equal(getReminders(list, {}, "2026-03-31")[0].daysWaiting, 58);
  assert.equal(toDateString(new Date(2026, 0, 5, 23, 59)), "2026-01-05");
});

// The same claim names the API puts in its tokens.
const CLAIM = "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/";
const token = (claims) =>
  `x.${Buffer.from(JSON.stringify(claims)).toString("base64url")}.x`;
const exp = Date.now() / 1000 + 60;

test("reads the user from a token and rejects bad or expired ones", () => {
  const email = { [`${CLAIM}emailaddress`]: "a@b.test" };
  assert.deepEqual(
    readToken(token({ exp, ...email, [`${CLAIM}givenname`]: "Zoë", [`${CLAIM}surname`]: "Łuk" })),
    { name: "Zoë Łuk", email: "a@b.test", initials: "ZŁ" },
  );
  assert.equal(readToken(token({ exp, ...email })).initials, "A");
  assert.equal(readToken(token({ exp: 1, ...email })), null);
  assert.equal(readToken(token(email)), null);
  assert.equal(readToken(null), null);
  assert.equal(readToken("junk"), null);
});

test("adds an application to the overview without changing the original", async () => {
  const empty = await fetchOverview("empty");
  const added = addApplication(empty, { companyName: "Acme", role: "Dev", status: "HR" });
  assert.equal(countByStatus(added.applications).HR, 1);
  assert.equal(added.activity[0].text, "Added Acme");
  assert.equal(empty.applications.length, 0);
});

test("the mock error state fails first, then recovers on retry", async () => {
  await assert.rejects(fetchOverview("error"));
  assert.ok((await fetchOverview("error")).applications.length);
});
