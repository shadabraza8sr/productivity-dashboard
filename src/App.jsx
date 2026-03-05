import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Notes from "./pages/Notes";
import Sidebar from "./components/Sidebar";
import Analytics from "./pages/Analytics";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>

      {/* Navbar at the top */}
      <Navbar />

      <div style={{ display: "flex" }}>

        {/* Sidebar */}
        <Sidebar />

        {/* Page Content */}
        <div
          style={{
            marginLeft: "220px",
            padding: "20px",
            width: "100%"
          }}
        >
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/analytics" element={<Analytics />} />
          </Routes>
        </div>

      </div>

    </BrowserRouter>
  );
}

export default App;