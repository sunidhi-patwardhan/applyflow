import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ChangePassword from "./pages/ChangePassword";
import Dashboard from "./pages/Dashboard";
import DeleteAccount from "./pages/DeleteAccount";
import ForgotPassword from "./pages/ForgotPassword";
import Help from "./pages/Help";
import Home from "./pages/Home";
import LogIn from "./pages/LogIn";
import NotFound from "./pages/NotFound";
import Overview from "./pages/Overview";
import Profile from "./pages/Profile";
import Register from "./pages/Register";
import Reminders from "./pages/Reminders";
import ResetPassword from "./pages/ResetPassword";
import { AuthProvider } from "./utils/AuthContext";
import { getCurrentUser } from "./utils/session";

function RequireLogin({ children }) {
  return getCurrentUser() ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/dashboard"
            element={
              <RequireLogin>
                <Dashboard />
              </RequireLogin>
            }
          />
          <Route
            path="/profile"
            element={
              <RequireLogin>
                <Profile />
              </RequireLogin>
            }
          />
          <Route
            path="/change-password"
            element={
              <RequireLogin>
                <ChangePassword />
              </RequireLogin>
            }
          />
          <Route
            path="/reminders"
            element={
              <RequireLogin>
                <Reminders />
              </RequireLogin>
            }
          />
          <Route
            path="/help"
            element={
              <RequireLogin>
                <Help />
              </RequireLogin>
            }
          />
          <Route
            path="/delete-account"
            element={
              <RequireLogin>
                <DeleteAccount />
              </RequireLogin>
            }
          />
          <Route path="/overview" element={<Overview />} />
          <Route path="/login" element={<LogIn />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
