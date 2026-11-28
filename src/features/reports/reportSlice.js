import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedDate: new Date().toISOString().split("T")[0],
  selectedMonth: new Date().toISOString().slice(0, 7),
};

const reportSlice = createSlice({
  name: "reports",
  initialState,

  reducers: {
    setSelectedDate: (state, action) => {
      state.selectedDate = action.payload;
    },

    setSelectedMonth: (state, action) => {
      state.selectedMonth = action.payload;
    },
  },
});

export const { setSelectedDate, setSelectedMonth } =
  reportSlice.actions;

export default reportSlice.reducer;