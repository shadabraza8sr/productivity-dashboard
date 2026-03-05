import { Drawer, List, ListItemButton, ListItemText, Box } from "@mui/material";
import { Link, useLocation } from "react-router-dom";

const drawerWidth = 220;

function Sidebar() {

  const location = useLocation();

  const menuItems = [
    { text: "Dashboard", path: "/" },
    { text: "Tasks", path: "/tasks" },
    { text: "Analytics", path: "/analytics" },
    { text: "Notes", path: "/notes" },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          top: "64px", // 🔥 pushes sidebar below navbar
        },
      }}
    >
      <Box sx={{ p: 2 }}>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.path}
            component={Link}
            to={item.path}
            selected={location.pathname === item.path}
            sx={{
              borderRadius: "8px",
              mb: 1,
              "&.Mui-selected": {
                backgroundColor: "#1976d2",
                color: "white",
              },
            }}
          >
            <ListItemText primary={item.text} />
          </ListItemButton>
        ))}
      </Box>
    </Drawer>
  );
}

export default Sidebar;