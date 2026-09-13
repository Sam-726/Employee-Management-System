import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Typography from "@mui/material/Typography";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import { useLocation, useParams } from "react-router-dom";

const drawerWidth = 260;

type TopbarProps = {
  handleDrawerToggle: () => void;
};

const getPageTitle = (pathname: string, id?: string) => {
  if (pathname === "/") return "Dashboard";
  if (pathname === "/profile") return "My Profile";
  if (pathname === "/employees") return "All Employees";
  if (pathname === `/employees/edit/${id}`) return "Edit Employee";
  if (pathname === "/add-employee") return "Add Employee";
  if (pathname === `/edit/${id}`) return "Edit Profile";
  if (pathname === `/employees/${id}`) return "Employee Details";
  return "Page";
};

export const Topbar = ({ handleDrawerToggle }: TopbarProps) => {
  const location = useLocation();
  const { id } = useParams();
  const title = getPageTitle(location.pathname, id);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        width: { sm: `calc(100% - ${drawerWidth}px)` },
        ml: { sm: `${drawerWidth}px` },
        backgroundColor: "rgba(248, 250, 252, 0.92)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        color: "#1e293b",
        borderBottom: "1px solid rgba(226, 232, 240, 0.8)",
        boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", minHeight: "64px !important" }}>
        <div className="flex items-center gap-3">
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{
              mr: 1,
              display: { sm: "none" },
              color: "#64748b",
              "&:hover": { backgroundColor: "rgba(241,245,249,0.9)" },
            }}
          >
            <MenuIcon />
          </IconButton>
          <div>
            <Typography
              variant="h6"
              noWrap
              component="h1"
              sx={{
                fontWeight: 700,
                color: "#0f172a",
                fontSize: "1.1rem",
                fontFamily: "'Plus Jakarta Sans', 'DM Sans', sans-serif",
                letterSpacing: "-0.3px",
              }}
            >
              {title}
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#94a3b8", fontSize: "0.7rem", fontWeight: 500 }}
            >
              Employee Management System
            </Typography>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <IconButton
            size="small"
            sx={{
              color: "#64748b",
              backgroundColor: "white",
              border: "1px solid #e2e8f0",
              borderRadius: "10px",
              p: 1,
              "&:hover": { backgroundColor: "#f1f5f9", color: "#4f46e5" },
            }}
          >
            <NotificationsNoneRoundedIcon fontSize="small" />
          </IconButton>
          <div className="flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-500 text-white text-sm font-bold shadow-sm">
            S
          </div>
        </div>
      </Toolbar>
    </AppBar>
  );
};
