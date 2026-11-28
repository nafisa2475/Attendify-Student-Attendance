import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { markAttendance } from "../features/attendance/attendanceSlice";

function getTodayDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function Attendance() {
  const dispatch = useDispatch();

  const students = useSelector(
    (state) => state.students.students
  );

  const records = useSelector(
    (state) => state.attendance.records
  );

  const [selectedDate, setSelectedDate] = useState(getTodayDate());

  const [selectedStatus, setSelectedStatus] = useState({});

  const [departmentFilter, setDepartmentFilter] = useState("");
  const [semesterFilter, setSemesterFilter] = useState("");
  const [sectionFilter, setSectionFilter] = useState("");

  const getStudentStatus = (studentId) => {
    const record = records.find(
      (record) =>
        record.studentId === studentId &&
        record.date === selectedDate
    );

    return record ? record.status : "Not Marked";
  };

  const handleMarkAttendance = (student) => {
    const status = selectedStatus[student.id] || "Present";

    dispatch(
      markAttendance({
        id: `${student.id}-${selectedDate}`,
        studentId: student.id,
        studentName: student.name,
        date: selectedDate,
        status,
      })
    );
  };

  const handleMarkAllPresent = () => {
    students.forEach((student) => {
      dispatch(
        markAttendance({
          id: `${student.id}-${selectedDate}`,
          studentId: student.id,
          studentName: student.name,
          date: selectedDate,
          status: "Present",
        })
      );
    });

    setSelectedStatus({});
  };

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

  const dailyRecords = records.filter(
    (record) => record.date === selectedDate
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

  return (
    <section className="attendance-page">
      <div className="page-heading">
        <h1>Attendance Management</h1>
        <p>Mark and manage student attendance.</p>
      </div>

      <div className="attendance-date">
        <label>Select Date:</label>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
      </div>

      <div className="attendance-stats">
        <div className="attendance-card present-card">
          <h3>Present</h3>
          <h2>{presentCount}</h2>
        </div>

        <div className="attendance-card absent-card">
          <h3>Absent</h3>
          <h2>{absentCount}</h2>
        </div>

        <div className="attendance-card late-card">
          <h3>Late</h3>
          <h2>{lateCount}</h2>
        </div>
      </div>

      <div className="attendance-list">
        <div className="attendance-heading">
          <h2>Student Attendance List</h2>

          <button
            className="primary-btn"
            onClick={handleMarkAllPresent}
            disabled={students.length === 0}
          >
            Mark All Present
          </button>
        </div>

        <div className="student-filters">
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
        </div>

        {filteredStudents.length === 0 ? (
          <p>No students available. Please add students first.</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Student Name</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th>Section</th>
                  <th>Attendance Status</th>
                  <th>Current Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>

                    <td>{student.name}</td>

                    <td>{student.department || "-"}</td>

                    <td>{student.semester || "-"}</td>

                    <td>{student.section || "-"}</td>

                    <td>
                      <select
                        value={
                          selectedStatus[student.id] ||
                          getStudentStatus(student.id) !== "Not Marked"
                            ? selectedStatus[student.id] ||
                              getStudentStatus(student.id)
                            : "Present"
                        }
                        onChange={(e) =>
                          setSelectedStatus({
                            ...selectedStatus,
                            [student.id]: e.target.value,
                          })
                        }
                      >
                        <option value="Present">Present</option>
                        <option value="Absent">Absent</option>
                        <option value="Late">Late</option>
                      </select>
                    </td>

                    <td>{getStudentStatus(student.id)}</td>

                    <td>
                      <button
                        className="primary-btn"
                        onClick={() => handleMarkAttendance(student)}
                      >
                        Save
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default Attendance;