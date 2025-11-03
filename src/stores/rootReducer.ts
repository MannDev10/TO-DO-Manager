import { combineReducers } from "@reduxjs/toolkit";
import TaskSlice from "./reducers/task";
import NoteSlice from "./reducers/note";

const rootReducer = combineReducers({
  task_data: TaskSlice,
  note_data: NoteSlice,
});

export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;