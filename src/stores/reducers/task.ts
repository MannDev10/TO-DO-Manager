import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const TaskSlice = createSlice({
  name: "Task_Data",
  initialState: {
    listTask: [] as any[],
    selectedTask: {
      id: '',
      title: '',
      description: '',
      isCompleted: false,
      createdAt: '',
      dueDate: '',
      priority: '',
      workers: [] as any[]
    },
  },
  reducers: {
    fetchTaskData(state, action: PayloadAction<any>) {
      state.listTask = action.payload;
    },
    fetchSelectedTask(state, action: PayloadAction<any>) {
      state.selectedTask = action.payload;
    },
  },
});

export const { fetchTaskData, fetchSelectedTask } = TaskSlice.actions;
export default TaskSlice.reducer;
