import { Card, CardContent, Typography, Grid } from "@mui/material";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const stats = [
  { title: "Total Tasks", value: 24 },
  { title: "Completed", value: 16 },
  { title: "Pending", value: 8 },
];

const chartData = [
  { day: "Mon", tasks: 3 },
  { day: "Tue", tasks: 5 },
  { day: "Wed", tasks: 2 },
  { day: "Thu", tasks: 6 },
  { day: "Fri", tasks: 4 },
  { day: "Sat", tasks: 3 },
  { day: "Sun", tasks: 1 },
];

function Dashboard() {
  return (
    <div style={{ padding: "30px" }}>
      <Typography variant="h4" gutterBottom>
        Productivity Dashboard
      </Typography>

      {/* Stats Cards */}
      <Grid container spacing={3} style={{ marginBottom: "40px" }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Card elevation={3}>
              <CardContent>
                <Typography variant="h6">{stat.title}</Typography>
                <Typography variant="h4">{stat.value}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Chart */}
      <Card elevation={3}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Weekly Productivity
          </Typography>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="tasks" fill="#1976d2" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

export default Dashboard;