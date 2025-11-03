import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const NoteSlice = createSlice({
  name: "Note_Data",
  initialState: {
    listNote: [] as any[],
    selectedNote: {
      id: '',
      title: '',
      description: '',
      color: '',
      createdAt: ''
    },
  },
  reducers: {
    fetchNoteData(state, action: PayloadAction<any>) {
      state.listNote = action.payload;
    },
    fetchSelectedNote(state, action: PayloadAction<any>) {
      state.selectedNote = action.payload;
    },
  },
});

export const { fetchNoteData, fetchSelectedNote } = NoteSlice.actions;
export default NoteSlice.reducer;
