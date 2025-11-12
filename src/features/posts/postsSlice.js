// src/features/posts/postsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/api";

export const fetchPosts = createAsyncThunk(
  "posts/fetchPosts",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/posts");
      const data = res.data.sort((a, b) => new Date(b.date) - new Date(a.date));
      return data;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to fetch posts");
    }
  }
);

export const addPost = createAsyncThunk(
  "posts/addPost",
  async (post, { rejectWithValue }) => {
    try {
      const res = await api.post("/posts", post);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to add post");
    }
  }
);

export const updatePost = createAsyncThunk(
  "posts/updatePost",
  async ({ id, updated }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/posts/${id}`, updated);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to update post");
    }
  }
);

export const deletePost = createAsyncThunk(
  "posts/deletePost",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/posts/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to delete post");
    }
  }
);

const postsSlice = createSlice({
  name: "posts",
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(fetchPosts.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(fetchPosts.fulfilled, (s, a) => { s.items = a.payload; s.loading = false; })
      .addCase(fetchPosts.rejected, (s, a) => { s.loading = false; s.error = a.payload || a.error.message; })

      // add
      .addCase(addPost.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(addPost.fulfilled, (s, a) => { s.items.push(a.payload); s.loading = false; })
      .addCase(addPost.rejected, (s, a) => { s.loading = false; s.error = a.payload || a.error.message; })

      // update
      .addCase(updatePost.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(updatePost.fulfilled, (s, a) => {
        const idx = s.items.findIndex(p => p.id === a.payload.id);
        if (idx !== -1) s.items[idx] = a.payload;
        s.loading = false;
      })
      .addCase(updatePost.rejected, (s, a) => { s.loading = false; s.error = a.payload || a.error.message; })

      // delete
      .addCase(deletePost.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(deletePost.fulfilled, (s, a) => { s.items = s.items.filter(p => p.id !== a.payload); s.loading = false; })
      .addCase(deletePost.rejected, (s, a) => { s.loading = false; s.error = a.payload || a.error.message; });
  }
});

export default postsSlice.reducer;
