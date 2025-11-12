import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchPosts, deletePost, updatePost } from "../features/posts/postsSlice";
import { Button, Image, Modal, Form } from "react-bootstrap";

export default function PostDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, loading } = useSelector(s => s.posts);
  const auth = useSelector(s => s.auth);

  const post = items.find(p => String(p.id) === String(id)) || null;

  useEffect(()=> {
    if (!items.length) dispatch(fetchPosts());
  }, [dispatch, items.length]);

  const handleDelete = async () => {
    if (!window.confirm("Delete post?")) return;
    await dispatch(deletePost(post.id));
    navigate("/");
  };

  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", image: "", category: "" });

  useEffect(() => {
    if (post) setForm({ title: post.title, description: post.description, image: post.image, category: post.category });
  }, [post]);

  // inside PostDetails.jsx
  const handleUpdate = async () => {
    const updated = { ...post, ...form, date: new Date().toISOString() };
    // pass single object as expected by createAsyncThunk
    const action = await dispatch(updatePost({ id: post.id, updated }));
    if (updatePost.fulfilled.match(action)) {
      setShow(false);
    } else {
      // optional: show error to user
      alert(action.payload || action.error?.message || "Update failed");
    }
  };


  if (loading) return <p>Loading...</p>;
  if (!post) return <p>Post not found.</p>;

  const canEdit = auth.user && auth.user.username === post.author;

  return (
    <div>
      <h2>{post.title}</h2>
      <p className="text-muted">{new Date(post.date).toLocaleString()} • {post.category} • by {post.author}</p>
      <Image src={post.image || "https://via.placeholder.com/800x300"} fluid className="mb-3" />
      <p>{post.description}</p>

      {canEdit && (
        <>
          <Button variant="warning" className="me-2" onClick={() => setShow(true)}>Edit</Button>
          <Button variant="danger" onClick={handleDelete}>Delete</Button>
        </>
      )}

      <hr />
      <Button as={Link} to="/">Back</Button>

      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton><Modal.Title>Edit Post</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2">
              <Form.Label>Title</Form.Label>
              <Form.Control value={form.title} onChange={e=>setForm({...form, title: e.target.value})} />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Category</Form.Label>
              <Form.Control value={form.category} onChange={e=>setForm({...form, category: e.target.value})} />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Image URL</Form.Label>
              <Form.Control value={form.image} onChange={e=>setForm({...form, image: e.target.value})} />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={5} value={form.description} onChange={e=>setForm({...form, description: e.target.value})} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={()=>setShow(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleUpdate}>Save</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
