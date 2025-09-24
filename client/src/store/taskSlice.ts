import {  createSlice } from "@reduxjs/toolkit";
import type { Task } from "../types/listType";


const initialState: Task[] = [];

export const taskSlice = createSlice({
    name: "task",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
    
           
          
    },
});

export default taskSlice.reducer;