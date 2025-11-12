import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import NavbarComp from "./components/Navbar";
import PostList from "./components/PostList";
import PostDetails from "./components/PostDetails";
import PostForm from "./components/PostForm";
import PrivateRoute from "./components/PrivateRoute";
import { Container } from "react-bootstrap";

export default function App() {
  return (
    <>
      <NavbarComp />
      <Container className="my-4">
        <Routes>
          <Route path="/" element={<PostList />} />
          <Route path="/posts/:id" element={<PostDetails />} />
          <Route
            path="/new"
            element={
              <PrivateRoute>
                <PostForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/edit/:id"
            element={
              <PrivateRoute>
                <PostForm editing />
              </PrivateRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Container>
    </>
  );
}
