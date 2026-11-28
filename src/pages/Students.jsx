import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  setInitialized,
} from "../features/students/studentSlice";

function Students() {
  const dispatch = useDispatch();

  const { students, loading, error, initialized } = useSelector(
    (state) => state.students
  );

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const [departmentFilter, setDepartmentFilter] = useState("");
  const [semesterFilter, setSemesterFilter] = useState("");
  const [sectionFilter, setSectionFilter] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    department: "",
    semester: "",
    section: "",
  });

  // Initialize student data
  useEffect(() => {
    if (!initialized) {
      if (students.length === 0) {
        dispatch(fetchStudents());
      } else {
        dispatch(setInitialized());
      }
    }
  }, [dispatch, initialized, students.length]);

  // Handle form input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Reset form
  const resetForm = () => {
    setEditId(null);

    setForm({
      name: "",
      email: "",
      phone: "",
      course: "",
      department: "",
      semester: "",
      section: "",
    });
  };

  // Add or update student
  const handleSubmit = (e) => {
    e.preventDefault();

    const studentData = {
      ...form,
      semester: Number(form.semester),
    };

    if (editId !== null) {
      dispatch(
        updateStudent({
          id: editId,
          ...studentData,
        })
      );
    } else {
      dispatch(addStudent(studentData));
    }

    resetForm();
  };

  // Edit student
  const handleEdit = (student) => {
    setEditId(student.id);

    setForm({
      name: student.name || "",
      email: student.email || "",
      phone: student.phone || "",
      course: student.course || "",
      department: student.department || "",
      semester: String(student.semester || ""),
      section: student.section || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Get available departments
  const departments = [
    ...new Set(
      students
        .map((student) => student.department)
        .filter(Boolean)
    ),
  ];

  // Get available sections
  const sections = [
    ...new Set(
      students
        .map((student) => student.section)
        .filter(Boolean)
    ),
  ];

  // Search and filter students
  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      !departmentFilter ||
      student.department === departmentFilter;

    const matchesSemester =
      !semesterFilter ||
      String(student.semester) === semesterFilter;

    const matchesSection =
      !sectionFilter ||
      student.section === sectionFilter;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesSemester &&
      matchesSection
    );
  });

  return (
    <section className="students-page">
      {/* Page Heading */}
      <div className="page-heading">
        <div>
          <h1>Students Management</h1>
          <p>Manage all registered students in one place.</p>
        </div>
      </div>

      {/* Student Form */}
      <form className="student-form" onSubmit={handleSubmit}>
        <h2>
          {editId !== null ? "Edit Student" : "Add New Student"}
        </h2>

        <div className="form-grid">
          <input
            type="text"
            name="name"
            placeholder="Student Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
          />

          <input
            type="text"
            name="course"
            placeholder="Course"
            value={form.course}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="department"
            placeholder="Department"
            value={form.department}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="semester"
            placeholder="Semester"
            min="1"
            value={form.semester}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="section"
            placeholder="Section (e.g. A, B, C)"
            value={form.section}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="primary-btn">
          {editId !== null ? "Update Student" : "Add Student"}
        </button>

        {editId !== null && (
          <button
            type="button"
            className="delete-btn cancel-btn"
            onClick={resetForm}
          >
            Cancel
          </button>
        )}
      </form>

      {/* Student List */}
      <div className="student-list">
        <div className="list-heading">
          <h2>Student List</h2>

          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Filters */}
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

          <button
            type="button"
            className="filter-reset-btn"
            onClick={() => {
              setDepartmentFilter("");
              setSemesterFilter("");
              setSectionFilter("");
              setSearch("");
            }}
          >
            Reset Filters
          </button>
        </div>

        {/* Loading and Error Messages */}
        {loading && <p>Loading students...</p>}

        {error && <p className="error-message">{error}</p>}

        {/* Students Table */}
        {!loading && (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Course</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th>Section</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.phone || "-"}</td>
                    <td>{student.course || "-"}</td>
                    <td>{student.department || "-"}</td>
                    <td>{student.semester || "-"}</td>
                    <td>{student.section || "-"}</td>

                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(student)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() =>
                          dispatch(deleteStudent(student.id))
                        }
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan="9">No students found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default Students;