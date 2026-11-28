import { configureStore, combineReducers } from "@reduxjs/toolkit";

import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";

import studentReducer from "../features/students/studentSlice";
import attendanceReducer from "../features/attendance/attendanceSlice";
import reportReducer from "../features/reports/reportSlice";

// Custom LocalStorage adapter
const storage = {
  getItem: (key) => {
    return Promise.resolve(localStorage.getItem(key));
  },

  setItem: (key, value) => {
    localStorage.setItem(key, value);
    return Promise.resolve();
  },

  removeItem: (key) => {
    localStorage.removeItem(key);
    return Promise.resolve();
  },
};

// Combine all reducers
const rootReducer = combineReducers({
  students: studentReducer,
  attendance: attendanceReducer,
  reports: reportReducer,
});

// Persistence configuration
const persistConfig = {
  key: "root",
  storage,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

// Logger middleware
const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Dispatching:", action.type);

  const result = next(action);

  console.log("Updated State:", store.getState());

  return result;
};

// Configure Redux Store
export const store = configureStore({
  reducer: persistedReducer,

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          FLUSH,
          REHYDRATE,
          PAUSE,
          PERSIST,
          PURGE,
          REGISTER,
        ],
      },
    }).concat(loggerMiddleware),
});

export const persistor = persistStore(store);