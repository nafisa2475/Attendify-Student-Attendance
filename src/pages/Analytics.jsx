import { useSelector } from "react-redux";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function Analytics() {
  const students = useSelector(
    (state) => state.students.students
  );

  const records = useSelector(
    (state) => state.attendance.records
  );

  const presentCount = records.filter(
    (record) => record.status === "Present"
  ).length;

  const absentCount = records.filter(
    (record) => record.status === "Absent"
  ).length;

  const lateCount = records.filter(
    (record) => record.status === "Late"
  ).length;

  const totalRecords = records.length;

  const overallPercentage =
    totalRecords > 0
      ? Math.round(
          ((presentCount + lateCount) / totalRecords) * 100
        )
      : 0;

  const studentAnalytics = students.map((student) => {
    const studentRecords = records.filter(
      (record) => record.studentId === student.id
    );

    const attended = studentRecords.filter(
      (record) =>
        record.status === "Present" ||
        record.status === "Late"
    ).length;

    const percentage =
      studentRecords.length > 0
        ? Math.round(
            (attended / studentRecords.length) * 100
          )
        : 0;

    return {
      name: student.name,
      percentage,
      totalRecords: studentRecords.length,
    };
  });

  const lowAttendanceStudents = studentAnalytics.filter(
    (student) =>
      student.totalRecords > 0 &&
      student.percentage < 45
  );

  return (
    <section className="analytics-page">
      <div className="page-heading">
        <h1>Attendance Analytics</h1>
        <p>Analyze student attendance performance.</p>
      </div>

      <div className="analytics-cards">
        <div className="analytics-card">
          <h3>Overall Attendance</h3>
          <h2>{overallPercentage}%</h2>
        </div>

        <div className="analytics-card">
          <h3>Total Records</h3>
          <h2>{totalRecords}</h2>
        </div>

        <div className="analytics-card">
          <h3>Present</h3>
          <h2>{presentCount}</h2>
        </div>

        <div className="analytics-card">
          <h3>Absent</h3>
          <h2>{absentCount}</h2>
        </div>
      </div>

      <div className="analytics-section">
        <h2>Student Attendance Percentage</h2>

        <div className="analytics-chart">
          {studentAnalytics.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={studentAnalytics}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar
                  dataKey="percentage"
                  fill="#5369d8"
                  name="Attendance %"
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p>No students available.</p>
          )}
        </div>
      </div>

      <div className="analytics-section">
        <h2>Low Attendance Students (Below 45%)</h2>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Attendance Percentage</th>
                <th>Total Records</th>
              </tr>
            </thead>

            <tbody>
              {lowAttendanceStudents.map((student, index) => (
                <tr key={index}>
                  <td>{student.name}</td>
                  <td>{student.percentage}%</td>
                  <td>{student.totalRecords}</td>
                </tr>
              ))}

              {lowAttendanceStudents.length === 0 && (
                <tr>
                  <td colSpan="3">
                    No students with attendance below 45%.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default Analytics;