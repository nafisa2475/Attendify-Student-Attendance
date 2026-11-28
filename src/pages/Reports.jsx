import { useState } from "react";
import { useSelector } from "react-redux";

function getTodayDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function Reports() {
  const students = useSelector(
    (state) => state.students.students
  );

  const records = useSelector(
    (state) => state.attendance.records
  );

  const [selectedDate, setSelectedDate] = useState(getTodayDate());
  const [selectedMonth, setSelectedMonth] = useState(
    getTodayDate().slice(0, 7)
  );

  const [departmentFilter, setDepartmentFilter] = useState("");
  const [semesterFilter, setSemesterFilter] = useState("");
  const [sectionFilter, setSectionFilter] = useState("");

  const departments = [
    ...new Set(
      students.map((student) => student.department).filter(Boolean)
    ),
  ];

  const sections = [
    ...new Set(
      students.map((student) => student.section).filter(Boolean)
    ),
  ];

  const filteredStudents = students.filter((student) => {
    return (
      (!departmentFilter ||
        student.department === departmentFilter) &&
      (!semesterFilter ||
        String(student.semester) === semesterFilter) &&
      (!sectionFilter ||
        student.section === sectionFilter)
    );
  });

  const filteredStudentIds = new Set(
    filteredStudents.map((student) => student.id)
  );

  const dailyRecords = records.filter(
    (record) =>
      record.date === selectedDate &&
      filteredStudentIds.has(record.studentId)
  );

  const monthlyRecords = records.filter(
    (record) =>
      record.date.startsWith(selectedMonth) &&
      filteredStudentIds.has(record.studentId)
  );

  const presentCount = dailyRecords.filter(
    (record) => record.status === "Present"
  ).length;

  const absentCount = dailyRecords.filter(
    (record) => record.status === "Absent"
  ).length;

  const lateCount = dailyRecords.filter(
    (record) => record.status === "Late"
  ).length;

  const attendancePercentage =
    dailyRecords.length > 0
      ? Math.round(
          ((presentCount + lateCount) / dailyRecords.length) * 100
        )
      : 0;

  const monthlyPresent = monthlyRecords.filter(
    (record) => record.status === "Present"
  ).length;

  const monthlyAbsent = monthlyRecords.filter(
    (record) => record.status === "Absent"
  ).length;

  const monthlyLate = monthlyRecords.filter(
    (record) => record.status === "Late"
  ).length;

  const exportCSV = () => {
    if (dailyRecords.length === 0) {
      alert("No attendance records available to export.");
      return;
    }

    const csvContent = [
      [
        "Student ID",
        "Student Name",
        "Date",
        "Department",
        "Semester",
        "Section",
        "Status",
      ],

      ...dailyRecords.map((record) => {
        const student = students.find(
          (item) => item.id === record.studentId
        );

        return [
          record.studentId,
          record.studentName,
          record.date,
          student?.department || "",
          student?.semester || "",
          student?.section || "",
          record.status,
        ];
      }),
    ]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value).replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `attendance-${selectedDate}.csv`;

    link.click();

    URL.revokeObjectURL(url);
  };

  const resetFilters = () => {
    setDepartmentFilter("");
    setSemesterFilter("");
    setSectionFilter("");
  };

  return (
    <section className="reports-page">
      <div className="page-heading">
        <h1>Attendance Reports</h1>
        <p>View daily and monthly student attendance reports.</p>
      </div>

      <div className="report-filter">
        <div>
          <label>Daily Report Date</label>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>

        <div>
          <label>Monthly Report</label>

          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          />
        </div>

        <button className="primary-btn" onClick={exportCSV}>
          Export CSV
        </button>
      </div>

      <div className="report-filters">
        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
        >
          <option value="">All Departments</option>

          {departments.map((department) => (
            <option key={department} value={department}>
              {department}
            </option>
          ))}
        </select>

        <select
          value={semesterFilter}
          onChange={(e) => setSemesterFilter(e.target.value)}
        >
          <option value="">All Semesters</option>

          {[1, 2, 3, 4, 5, 6, 7, 8].map((semester) => (
            <option key={semester} value={semester}>
              Semester {semester}
            </option>
          ))}
        </select>

        <select
          value={sectionFilter}
          onChange={(e) => setSectionFilter(e.target.value)}
        >
          <option value="">All Sections</option>

          {sections.map((section) => (
            <option key={section} value={section}>
              Section {section}
            </option>
          ))}
        </select>

        <button
          className="filter-reset-btn"
          onClick={resetFilters}
        >
          Reset Filters
        </button>
      </div>

      <div className="report-cards">
        <div className="report-card">
          <h3>Present</h3>
          <h2>{presentCount}</h2>
        </div>

        <div className="report-card">
          <h3>Absent</h3>
          <h2>{absentCount}</h2>
        </div>

        <div className="report-card">
          <h3>Late</h3>
          <h2>{lateCount}</h2>
        </div>

        <div className="report-card">
          <h3>Attendance Rate</h3>
          <h2>{attendancePercentage}%</h2>
        </div>
      </div>

      <div className="report-section">
        <h2>Daily Attendance Report</h2>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {dailyRecords.map((record) => (
                <tr key={record.id}>
                  <td>{record.studentName}</td>
                  <td>{record.date}</td>
                  <td>{record.status}</td>
                </tr>
              ))}

              {dailyRecords.length === 0 && (
                <tr>
                  <td colSpan="3">
                    No attendance records for this date.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="report-section">
        <h2>Monthly Attendance Summary</h2>

        <div className="monthly-summary">
          <p>
            <strong>Month:</strong> {selectedMonth}
          </p>

          <p>
            <strong>Total Students:</strong> {filteredStudents.length}
          </p>

          <p>
            <strong>Present Records:</strong> {monthlyPresent}
          </p>

          <p>
            <strong>Absent Records:</strong> {monthlyAbsent}
          </p>

          <p>
            <strong>Late Records:</strong> {monthlyLate}
          </p>

          <p>
            <strong>Total Attendance Records:</strong>{" "}
            {monthlyRecords.length}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Reports;