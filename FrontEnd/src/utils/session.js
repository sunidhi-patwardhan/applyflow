export const getInitials = (name) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

// ASP.NET Core writes claims into the token under these long names.
const CLAIM = "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/";

// Reads the display details out of a login token. Returns null when the token is
// missing, malformed or expired. The server still verifies every request.
export const readToken = (token) => {
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    const claims = JSON.parse(new TextDecoder().decode(bytes));
    if (!(claims.exp * 1000 > Date.now())) return null;

    const email = claims[`${CLAIM}emailaddress`];
    const name = [claims[`${CLAIM}givenname`], claims[`${CLAIM}surname`]]
      .filter(Boolean)
      .join(" ");
    const initials = getInitials(name || (email?.[0] ?? ""));
    return { name, email, initials };
  } catch {
    return null;
  }
};

export const getCurrentUser = () =>
  readToken(localStorage.getItem("authToken"));
