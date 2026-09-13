import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import { toast } from "react-toastify";

const drawerWidth = 260;

type SidebarProps = {
  mobileOpen: boolean;
  handleDrawerClose: () => void;
  container?: (() => HTMLElement) | undefined;
  handleDrawerTransitionEnd: () => void;
};

const navItems = [
  {
    title: "Dashboard",
    icon: <DashboardIcon fontSize="small" />,
    navLink: "/",
  },
  {
    title: "All Employees",
    icon: <PeopleIcon fontSize="small" />,
    navLink: "/employees",
  },
  {
    title: "Add Employee",
    icon: <PersonAddIcon fontSize="small" />,
    navLink: "/add-employee",
  },
  {
    title: "My Profile",
    icon: <AccountBoxIcon fontSize="small" />,
    navLink: "/profile",
  },
];

export const Sidebar = ({
  mobileOpen,
  handleDrawerClose,
  container,
  handleDrawerTransitionEnd,
}: SidebarProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogoutClick = () => {
    const confirmed = window.confirm("Are you sure you want to log out?");
    if (confirmed) {
      localStorage.removeItem("token");
      toast.success("Logout successful");
      navigate("/sign-in");
    }
  };

  const drawer = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200/80 justify-between">
      <div>
        <Logo />
        <div className="px-4 py-2">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">
            Main Menu
          </div>
          <List className="space-y-1 p-0">
            {navItems.map((item) => {
              const isActive = location.pathname === item.navLink;
              return (
                <ListItem key={item.title} disablePadding>
                  <ListItemButton
                    component={Link}
                    to={item.navLink}
                    onClick={handleDrawerClose}
                    sx={{
                      borderRadius: "10px",
                      mx: 0.5,
                      py: 1.25,
                      px: 2,
                      backgroundColor: isActive ? "rgba(79, 70, 229, 0.08)" : "transparent",
                      color: isActive ? "#4f46e5" : "#475569",
                      fontWeight: isActive ? 600 : 500,
                      borderLeft: isActive ? "3px solid #4f46e5" : "3px solid transparent",
                      "&:hover": {
                        backgroundColor: isActive ? "rgba(79, 70, 229, 0.12)" : "rgba(241, 245, 249, 0.9)",
                        color: isActive ? "#4338ca" : "#1e293b",
                      },
                      transition: "all 0.15s ease-in-out",
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 38,
                        color: isActive ? "#4f46e5" : "#64748b",
                      }}
                    >
                      {item.icon}
                    </ListItemIcon>
                    <ListItemText
                      primary={item.title}
                      primaryTypographyProps={{
                        fontSize: "0.875rem",
                        fontWeight: isActive ? 600 : 500,
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>
        </div>
      </div>

      <div className="p-4 border-t border-slate-100 space-y-2">
        <Link
          to="/profile"
          onClick={handleDrawerClose}
          className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-slate-50 transition"
        >
          <div className="flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-500 text-white text-sm font-bold">
            S
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-800 truncate">Sameer</p>
            <p className="text-xs text-slate-400">View profile</p>
          </div>
        </Link>
        <ListItem disablePadding>
          <ListItemButton
            onClick={handleLogoutClick}
            sx={{
              borderRadius: "10px",
              py: 1.2,
              px: 2,
              color: "#ef4444",
              "&:hover": {
                backgroundColor: "rgba(254, 242, 242, 0.8)",
                color: "#dc2626",
              },
              transition: "all 0.15s ease-in-out",
            }}
          >
            <ListItemIcon sx={{ minWidth: 38, color: "#ef4444" }}>
              <LogoutIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText
              primary="Log Out"
              primaryTypographyProps={{
                fontSize: "0.875rem",
                fontWeight: 600,
              }}
            />
          </ListItemButton>
        </ListItem>
      </div>
    </div>
  );

  return (
    <nav style={{ flexShrink: 0 }} aria-label="sidebar navigation">
      {/* Mobile drawer */}
      <Drawer
        container={container}
        variant="temporary"
        open={mobileOpen}
        onTransitionEnd={handleDrawerTransitionEnd}
        onClose={handleDrawerClose}
        sx={{
          display: { xs: "block", sm: "none" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
            borderRight: "1px solid #e2e8f0",
          },
        }}
        slotProps={{
          root: {
            keepMounted: true,
          },
        }}
      >
        {drawer}
      </Drawer>

      {/* Permanent drawer for desktop */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", sm: "block" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
            borderRight: "1px solid #e2e8f0",
          },
        }}
        open
      >
        {drawer}
      </Drawer>
    </nav>
  );
};
