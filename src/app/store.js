// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import postsReducer from "../features/posts/postsSlice";
import authReducer from "../features/auth/authSlice";

const store = configureStore({
  reducer: {
    posts: postsReducer,
    auth: authReducer
  }
  // NOTE: configureStore already includes redux-thunk by default.
});

export default store;
