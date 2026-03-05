import { useEffect, useState } from "react";
import { Typography, Card, CardContent, Grid } from "@mui/material";
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts";

function Analytics() {

  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(saved);
  }, []);

  const todo = tasks.filter(t => t.status === "todo").length;
  const progress = tasks.filter(t => t.status === "progress").length;
  const done = tasks.filter(t => t.status === "done").length;

  const data = [
    { name: "Todo", value: todo },
    { name: "Progress", value: progress },
    { name: "Done", value: done }
  ];

  const COLORS = ["#2196f3", "#ff9800", "#4caf50"];

  return (
    <div style={{ padding: "25px" }}>

      <Typography variant="h4" gutterBottom>
        📊 Analytics Dashboard
      </Typography>

      <Grid container spacing={3}>

        {/* PIE CHART */}
        <Grid item xs={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Task Distribution</Typography>

              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={100}
                    label
                  >
                    {data.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>

            </CardContent>
          </Card>
        </Grid>

        {/* BAR CHART */}
        <Grid item xs={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Task Status Overview</Typography>

              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#1976d2" />
                </BarChart>
              </ResponsiveContainer>

            </CardContent>
          </Card>
        </Grid>

      </Grid>

    </div>
  );
}

export default Analytics;