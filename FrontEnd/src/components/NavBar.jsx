import { useState } from "react";
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Button,
  Container,
  Divider,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from "@mui/material";
import DeleteForeverOutlinedIcon from "@mui/icons-material/DeleteForeverOutlined";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import SpaceDashboardOutlinedIcon from "@mui/icons-material/SpaceDashboardOutlined";
import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { useAuth } from "../utils/AuthContext";
import { useProfile, useReminders } from "../services/queries/queries";
import { getCurrentUser, getInitials } from "../utils/session";

export default function NavBar({ links = [] }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const { logout } = useAuth();
  const { pathname } = useLocation();
  const user = getCurrentUser();
  // The login token keeps the old name after an edit, so prefer the profile.
  const { data: profile } = useProfile();
  const { reminders } = useReminders();
  const name = profile
    ? `${profile.firstName} ${profile.lastName}`
    : user?.name;

  const closeMenu = () => setAnchorEl(null);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "background.paper",
        color: "text.primary",
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ gap: { xs: 0.5, sm: 1 } }}>
          <Logo />
          <Box sx={{ flexGrow: 1, ml: 3, display: { xs: "none", md: "block" } }}>
            {links.map((link) => (
              <Button key={link.href} href={link.href} color="inherit">
                {link.label}
              </Button>
            ))}
          </Box>
          <Box sx={{ flexGrow: 1, display: { md: "none" } }} />
          <ThemeToggle />
          {user ? (
            <>
              <IconButton
                aria-label={
                  reminders.length
                    ? `Account menu, ${reminders.length} to follow up`
                    : "Account menu"
                }
                aria-haspopup="menu"
                onClick={(event) => setAnchorEl(event.currentTarget)}
              >
                <Badge
                  variant="dot"
                  color="error"
                  overlap="circular"
                  invisible={reminders.length === 0}
                >
                  <Avatar
                    src={profile?.profilePicture ?? undefined}
                    alt=""
                    sx={{
                      width: 34,
                      height: 34,
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      bgcolor: "primary.main",
                      color: "primary.contrastText",
                    }}
                  >
                    {name ? getInitials(name) : user.initials}
                  </Avatar>
                </Badge>
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={closeMenu}
              >
                <Box sx={{ px: 2, py: 1 }}>
                  <Typography fontWeight={600}>
                    Hello, {name || user.email}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {user.email}
                  </Typography>
                </Box>
                <Divider />
                {pathname !== "/dashboard" && (
                  <MenuItem
                    component={Link}
                    to="/dashboard"
                    onClick={closeMenu}
                  >
                    <ListItemIcon>
                      <SpaceDashboardOutlinedIcon fontSize="small" />
                    </ListItemIcon>
                    Dashboard
                  </MenuItem>
                )}
                <MenuItem component={Link} to="/profile" onClick={closeMenu}>
                  <ListItemIcon>
                    <PersonOutlinedIcon fontSize="small" />
                  </ListItemIcon>
                  My profile
                </MenuItem>
                <MenuItem component={Link} to="/reminders" onClick={closeMenu}>
                  <ListItemIcon>
                    <NotificationsOutlinedIcon fontSize="small" />
                  </ListItemIcon>
                  Reminders
                  {reminders.length > 0 && (
                    <Typography
                      component="span"
                      variant="body2"
                      color="text.secondary"
                      sx={{ ml: "auto", pl: 2 }}
                    >
                      {reminders.length}
                    </Typography>
                  )}
                </MenuItem>
                <MenuItem
                  component={Link}
                  to="/change-password"
                  onClick={closeMenu}
                >
                  <ListItemIcon>
                    <LockOutlinedIcon fontSize="small" />
                  </ListItemIcon>
                  Change password
                </MenuItem>
                <MenuItem component={Link} to="/help" onClick={closeMenu}>
                  <ListItemIcon>
                    <HelpOutlineIcon fontSize="small" />
                  </ListItemIcon>
                  Help and feedback
                </MenuItem>
                <Divider />
                <MenuItem
                  onClick={() => {
                    closeMenu();
                    logout();
                  }}
                >
                  <ListItemIcon>
                    <LogoutOutlinedIcon fontSize="small" />
                  </ListItemIcon>
                  Log out
                </MenuItem>
                <MenuItem
                  component={Link}
                  to="/delete-account"
                  onClick={closeMenu}
                  sx={{ color: "error.main" }}
                >
                  <ListItemIcon sx={{ color: "inherit" }}>
                    <DeleteForeverOutlinedIcon fontSize="small" />
                  </ListItemIcon>
                  Delete my account
                </MenuItem>
              </Menu>
            </>
          ) : (
            <>
              <Button
                component={Link}
                to="/login"
                color="inherit"
                sx={{ whiteSpace: "nowrap" }}
              >
                Log in
              </Button>
              <Button
                component={Link}
                to="/register"
                variant="contained"
                sx={{ whiteSpace: "nowrap" }}
              >
                Sign up
              </Button>
            </>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}
