import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const archiveSlice = createSlice({
  name: 'archive',
  initialState,
  reducers: {
    archiveItems: (state, action) => {
      state.items.push(...action.payload);
    },
    // unarchiveItem: (state, action) => {
    //   // find and remove the item from archive
    //   const index = state.items.findIndex(
    //     (item) => item.id === action.payload
    //   );
    //   if (index !== -1) {
    //     state.items.splice(index, 1);
    //   }},
    unarchiveItem: (state, action) => {
  // find and remove the single item from archive
  state.items = state.items.filter((item) => item.id !== action.payload);
},
  },
});

export const { archiveItems, unarchiveItem } = archiveSlice.actions;
export default archiveSlice.reducer;