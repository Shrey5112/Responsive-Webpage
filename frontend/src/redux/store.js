import { configureStore } from "@reduxjs/toolkit";
import archiveReducer from "./archiveSlice.js";
import boardReducer from "./boardSlice.js";

export const store = configureStore({
  reducer: {
    board: boardReducer,
    archive: archiveReducer,
  },
});
