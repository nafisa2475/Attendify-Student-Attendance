import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  records: [],
};

const attendanceSlice = createSlice({
  name: "attendance",
  initialState,

  reducers: {
    markAttendance: (state, action) => {
      const existingRecord = state.records.find(
        (record) =>
          record.studentId === action.payload.studentId &&
          record.date === action.payload.date
      );

      if (existingRecord) {
        existingRecord.status = action.payload.status;
      } else {
        state.records.push(action.payload);
      }
    },

    updateAttendance: (state, action) => {
      const record = state.records.find(
        (item) => item.id === action.payload.id
      );

      if (record) {
        record.status = action.payload.status;
      }
    },

    deleteAttendance: (state, action) => {
      state.records = state.records.filter(
        (record) => record.id !== action.payload
      );
    },
  },
});

export const {
  markAttendance,
  updateAttendance,
  deleteAttendance,
} = attendanceSlice.actions;

export default attendanceSlice.reducer;