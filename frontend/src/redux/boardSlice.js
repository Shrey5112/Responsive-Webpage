import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: null,
};

const boardSlice = createSlice({
  name: "board",
  initialState,
  reducers: {
    setInitialList: (state, action) => {
      if (!state.list) {
        state.list = action.payload;
      }
    },
    updateList: (state, action) => {
      state.list = action.payload;
    },
    restoreItem: (state, action) => {
      const { columnId, cardId, item } = action.payload;
      const column = state.list.columns[columnId];
      const card = column.cards.find((c) => c.id === cardId);

      if (card) {
        card.items.push(item);
      }
    },
  },
});

export const { setInitialList, updateList, restoreItem } =
  boardSlice.actions;
export default boardSlice.reducer;
