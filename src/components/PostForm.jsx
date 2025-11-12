import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addPost, updatePost, fetchPosts } from "../features/posts/postsSlice";
import { useNavigate, useParams } from "react-router-dom";
import { Form, Button } from "react-bootstrap";

export default function PostForm({ editing=false }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { items } = useSelector(s => s.posts);
  const auth = useSelector(s => s.auth);

  useEffect(() => {
    if (!items.length) dispatch(fetchPosts());
  }, [dispatch, items.length]);

  const existing = editing ? items.find(p=>String(p.id) === String(id)) : null;

  const [form, setForm] = useState({
    title: existing?.title || "",
    description: existing?.description || "",
    image: existing?.image || "",
    category: existing?.category || "General",
    date: existing?.date || new Date().toISOString(),
    author: existing?.author || (auth.user ? auth.user.username : ""),
    popularity: existing?.popularity || 0
  });

  useEffect(() => {
    if (existing) setForm(prev => ({ ...prev, ...existing }));
  }, [existing]);

  const validate = () => form.title.trim() && form.description.trim();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      alert("Title and description are required");
      return;
    }

    const toCreate = {
      ...form,
      date: new Date().toISOString(),
      author: auth.user?.username || "guest"
    };

    try {
      console.log("Attempting to add post — payload:", toCreate);

      const action = await dispatch(addPost(toCreate));
      console.log("dispatch(addPost) result action:", action);

      // If using createAsyncThunk, check fulfilled:
      if (addPost.fulfilled.match(action)) {
        const created = action.payload;
        console.log("Post created:", created);
        // navigate to created post if id exists
        if (created && created.id) {
          navigate(`/posts/${created.id}`);
          return;
        }
        // fallback
        navigate("/");
        return;
      }

      // If rejected
      if (addPost.rejected.match(action)) {
        console.error("Add post rejected:", action.payload || action.error);
        alert("Failed to add post: " + (action.payload || action.error?.message));
        return;
      }

      // Fallback if action shape unexpected
      console.warn("Unexpected addPost action:", action);
      navigate("/");
    } catch (err) {
      console.error("Exception while adding post:", err);
      alert("Error adding post: " + (err.message || err));
    }
  };


  return (
    <div>
      <h2>{editing ? "Edit Post" : "Create Post"}</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-2">
          <Form.Label>Title</Form.Label>
          <Form.Control value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Category</Form.Label>
          <Form.Control value={form.category} onChange={e=>setForm({...form, category:e.target.value})} />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Image URL</Form.Label>
          <Form.Control value={form.image} onChange={e=>setForm({...form, image:e.target.value})} />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Description</Form.Label>
          <Form.Control as="textarea" rows={6} value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
        </Form.Group>

        <Button type="submit" variant="success">{editing ? "Update" : "Add Post"}</Button>
      </Form>
    </div>
  );
}
