import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Fetch sample students from API
export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",

  async () => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch students");
    }

    const data = await response.json();

    return data.map((student) => ({
      id: student.id,
      name: student.name,
      email: student.email,
      phone: student.phone,
      course: "Computer Science",
      department: "Computer Science",
      semester: 1,
      section: "A",
    }));
  },

  {
    condition: (_, { getState }) => {
      const { initialized, loading } = getState().students;

      return !initialized && !loading;
    },
  }
);

// Initial State
const initialState = {
  students: [],
  loading: false,
  error: null,
  initialized: false,
};

// Student Slice
const studentSlice = createSlice({
  name: "students",
  initialState,

  reducers: {
    // Add Student
    addStudent: (state, action) => {
      state.students.push({
        id: Date.now(),
        ...action.payload,
      });
    },

    // Update Student
    updateStudent: (state, action) => {
      const index = state.students.findIndex(
        (student) => student.id === action.payload.id
      );

      if (index !== -1) {
        state.students[index] = action.payload;
      }
    },

    // Delete Student
    deleteStudent: (state, action) => {
      state.students = state.students.filter(
        (student) => student.id !== action.payload
      );
    },

    // Mark Initialization Complete
    setInitialized: (state) => {
      state.initialized = true;
    },
  },

  // Handle API Requests
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.initialized = true;
        state.students = action.payload;
      })

      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.initialized = true;
        state.error = action.error.message;
      });
  },
});

// Export Actions
export const {
  addStudent,
  updateStudent,
  deleteStudent,
  setInitialized,
} = studentSlice.actions;

// Export Reducer
export default studentSlice.reducer;