import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
// import { User, UserState } from './types';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, thunkAPI) => {
    try {
      const response = await axios.get(`${BASE_URL}/users`);
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const addUser = createAsyncThunk(
  'users/addUsers',
  async (userId: any, thunkAPI) => {
    try {
      const response = await axios.get(BASE_URL + '/users/' + userId);
      return response.data;
    } catch (error: any) {
      console.log("Error", error)
      return thunkAPI.rejectWithValue(error.message);
    }
  }
)

const initialState = {
  users: [],
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      // Get users case:->
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.users = []
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
        state.error = null;
      })
      .addCase(fetchUsers.rejected, (state) => {
        state.loading = false;
        state.error = null;
      })

      // Add user
      .addCase(addUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.users = [];
      })
      .addCase(addUser.fulfilled, (state: any, action: any) => {
        state.loading = false;
        state.users.push(action.payload); // add new user
      })
      .addCase(addUser.rejected, (state, action) => {
        state.loading = false;
        state.error = null;
      });
  }
})
export default userSlice.reducer;