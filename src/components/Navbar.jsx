import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {

  const { toggleTheme, mode } = useContext(ThemeContext);

  return (
    <AppBar position="static">
      <Toolbar>

        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          🚀 Productivity Dashboard
        </Typography>

        <Button color="inherit" onClick={toggleTheme}>
          {mode === "light" ? "🌙 Dark" : "☀ Light"}
        </Button>

      </Toolbar>
    </AppBar>
  );
}

export default Navbar;