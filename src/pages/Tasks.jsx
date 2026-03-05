import { useState, useEffect } from "react";
import {
  TextField,
  Button,
  Typography,
  Grid,
  Card,
  CardContent,
  Select,
  MenuItem,
  Chip,
  Box
} from "@mui/material";

function Tasks() {

  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("Low");
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState("All");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      text: task,
      priority: priority,
      status: "todo"
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const moveTask = (id, status) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, status } : t
      )
    );
  };

  const priorityColor = (p) => {
    if (p === "High") return "error";
    if (p === "Medium") return "warning";
    return "success";
  };

  // FILTER LOGIC
  const filteredTasks = tasks.filter((t) => {
    const matchesSearch = t.text.toLowerCase().includes(search.toLowerCase());
    const matchesPriority =
      filterPriority === "All" || t.priority === filterPriority;
    return matchesSearch && matchesPriority;
  });

  const renderTasks = (status) => {
    return filteredTasks
      .filter((t) => t.status === status)
      .map((t) => (
        <Card key={t.id} sx={{ mb: 2 }}>
          <CardContent>

            <Typography fontWeight="bold">
              {t.text}
            </Typography>

            <Chip
              label={t.priority}
              color={priorityColor(t.priority)}
              size="small"
              sx={{ mt: 1 }}
            />

            <Box sx={{ mt: 2, display: "flex", gap: 1, flexWrap: "wrap" }}>

              {status !== "todo" && (
                <Button size="small" variant="outlined"
                  onClick={() => moveTask(t.id, "todo")}>
                  Todo
                </Button>
              )}

              {status !== "progress" && (
                <Button size="small" variant="outlined"
                  onClick={() => moveTask(t.id, "progress")}>
                  Progress
                </Button>
              )}

              {status !== "done" && (
                <Button size="small" variant="outlined"
                  onClick={() => moveTask(t.id, "done")}>
                  Done
                </Button>
              )}

              <Button
                size="small"
                color="error"
                variant="contained"
                onClick={() => deleteTask(t.id)}
              >
                Delete
              </Button>

            </Box>

          </CardContent>
        </Card>
      ));
  };

  return (
    <div style={{ padding: "25px" }}>

      <Typography variant="h4" fontWeight="bold" gutterBottom>
        🚀 Task Manager
      </Typography>

      {/* CREATE TASK */}
      <Box sx={{ display: "flex", gap: 2, mb: 3, maxWidth: "800px" }}>

        <TextField
          label="New Task"
          fullWidth
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <Select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <MenuItem value="Low">Low</MenuItem>
          <MenuItem value="Medium">Medium</MenuItem>
          <MenuItem value="High">High</MenuItem>
        </Select>

        <Button variant="contained" onClick={addTask}>
          Add
        </Button>

      </Box>

      {/* SEARCH + FILTER */}
      <Box sx={{ display: "flex", gap: 2, mb: 3, maxWidth: "800px" }}>

        <TextField
          label="Search Tasks"
          fullWidth
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <Select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Low">Low</MenuItem>
          <MenuItem value="Medium">Medium</MenuItem>
          <MenuItem value="High">High</MenuItem>
        </Select>

      </Box>

      {/* TASK COUNTERS */}
      <Box sx={{ mb: 3 }}>
        <Typography>
          Total Tasks: {tasks.length} |
          Todo: {tasks.filter(t => t.status === "todo").length} |
          Progress: {tasks.filter(t => t.status === "progress").length} |
          Done: {tasks.filter(t => t.status === "done").length}
        </Typography>
      </Box>

      {/* TASK COLUMNS */}
      <Grid container spacing={3}>

        {["todo", "progress", "done"].map((status) => (
          <Grid item xs={4} key={status}>
            <Typography variant="h6" gutterBottom>
              {status.toUpperCase()}
            </Typography>

            <Box sx={{
              background: "#f4f6f8",
              padding: "15px",
              borderRadius: "10px",
              minHeight: "300px"
            }}>
              {renderTasks(status)}
            </Box>

          </Grid>
        ))}

      </Grid>

    </div>
  );
}

export default Tasks;