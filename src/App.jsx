import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";

import { useSelector } from "react-redux";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import Students from "./pages/Students";
import Attendance from "./pages/Attendance";
import Reports from "./pages/Reports";
import Analytics from "./pages/Analytics";

import "./App.css";

function getTodayDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function Dashboard() {
  const students = useSelector(
    (state) => state.students.students
  );

  const records = useSelector(
    (state) => state.attendance.records
  );

  const today = getTodayDate();

  const todayRecords = records.filter(
    (record) => record.date === today
  );

  const presentCount = todayRecords.filter(
    (record) => record.status === "Present"
  ).length;

  const absentCount = todayRecords.filter(
    (record) => record.status === "Absent"
  ).length;

  const lateCount = todayRecords.filter(
    (record) => record.status === "Late"
  ).length;

  const attendanceData = [
    { status: "Present", count: presentCount },
    { status: "Absent", count: absentCount },
    { status: "Late", count: lateCount },
  ];

  return (
    <>
      <section className="welcome">
        <h1>Welcome Back!</h1>
        <p>Here's what's happening with your students today.</p>
      </section>

      <section className="stats">
        <div className="stat-card">
          <h3>Total Students</h3>
          <h1>{students.length}</h1>
          <p>Registered students</p>
        </div>

        <div className="stat-card">
          <h3>Present</h3>
          <h1>{presentCount}</h1>
          <p>Students present today</p>
        </div>

        <div className="stat-card">
          <h3>Absent</h3>
          <h1>{absentCount}</h1>
          <p>Students absent today</p>
        </div>

        <div className="stat-card">
          <h3>Late</h3>
          <h1>{lateCount}</h1>
          <p>Students arrived late</p>
        </div>
      </section>

      <section className="chart-section">
        <h2>Today's Attendance Overview</h2>

        <p>Monitor your students' attendance performance.</p>

        <div className="chart-placeholder">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="status" />

              <YAxis allowDecimals={false} />

              <Tooltip />

              <Legend />

              <Bar
                dataKey="count"
                fill="#5369d8"
                name="Students"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </>
  );
}

function AppLayout() {
  return (
    <div className="app">
      <aside className="sidebar">
        <h2>Attendify</h2>

        <nav>
          <NavLink to="/" end>
            Dashboard
          </NavLink>

          <NavLink to="/students">
            Students
          </NavLink>

          <NavLink to="/attendance">
            Attendance
          </NavLink>

          <NavLink to="/reports">
            Reports
          </NavLink>

          <NavLink to="/analytics">
            Analytics
          </NavLink>
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h2>Attendify</h2>
          <span>Student Attendance Management</span>
        </header>

        <Routes>
          <Route path="/" element={<Dashboard />} />

          <Route
            path="/students"
            element={<Students />}
          />

          <Route
            path="/attendance"
            element={<Attendance />}
          />

          <Route
            path="/reports"
            element={<Reports />}
          />

          <Route
            path="/analytics"
            element={<Analytics />}
          />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;