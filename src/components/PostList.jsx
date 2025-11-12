import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "../features/posts/postsSlice";
import { Row, Col, Card, Button, Form } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function PostList() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector(s => s.posts);

  const [sortBy, setSortBy] = useState("date");
  const [filterCategory, setFilterCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  
  const categories = ["All", ...Array.from(new Set(items.map(p => p.category)))];

  const visible = items
    .filter(p => filterCategory === "All" ? true : p.category === filterCategory)
    .filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()))
    .slice()
    .sort((a,b) => {
      if (sortBy === "date") return new Date(b.date) - new Date(a.date);
      if (sortBy === "popularity") return (b.popularity||0) - (a.popularity||0);
      return 0;
    });

  return (
    <div>
      <h2>Posts</h2>

      <Form className="mb-3 d-flex gap-2">
        <Form.Control placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)} style={{maxWidth:300}} />
        <Form.Select value={filterCategory} onChange={e=>setFilterCategory(e.target.value)} style={{maxWidth:200}}>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </Form.Select>
        <Form.Select value={sortBy} onChange={e=>setSortBy(e.target.value)} style={{maxWidth:200}}>
          <option value="date">Sort by: Date</option>
          <option value="popularity">Sort by: Popularity</option>
        </Form.Select>
      </Form>

      {loading && <p>Loading posts...</p>}
      {error && <p className="text-danger">{error}</p>}

      <Row xs={1} md={2} lg={3} className="g-4">
        {visible.map(post => (
          <Col key={post.id}>
            <Card>
              <Card.Img variant="top" src={post.image || "https://via.placeholder.com/600x200"} />
              <Card.Body>
                <Card.Title>{post.title}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">
                  {new Date(post.date).toLocaleString()} • {post.category} • by {post.author}
                </Card.Subtitle>
                <Card.Text style={{height: "3.6em", overflow: "hidden"}}>{post.description}</Card.Text>
                <Button as={Link} to={`/posts/${post.id}`} variant="primary">Read</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
